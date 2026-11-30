import { auth, db, adminUIDs } from "./firebase.js";
import { onAuthStateChanged } from "https://www.gstatic.com/firebasejs/13.4.0/firebase-auth.js";
import {
    collection,
    addDoc,
    getDoc,
    getDocs,
    query,
    orderBy,
    where,
    serverTimestamp,
    deleteDoc,
    doc,
    updateDoc,
    onSnapshot
} from "https://www.gstatic.com/firebasejs/13.4.0/firebase-firestore.js";

// Resolve the currently signed-in Firebase user
export function getCurrentUser() {
    if (auth.currentUser) {
        return Promise.resolve(auth.currentUser);
    }
    return new Promise((resolve) => {
        const unsubscribe = onAuthStateChanged(auth, (user) => {
            unsubscribe();
            resolve(user);
        });
    });
}

// Check if the logged-in student is an authorized admin
export async function checkUserIsAdmin(user) {
    if (!user) raeturn false;
    if (adminUIDs.includes(user.uid)) return true;

    try {
        const profileSnap = await getDoc(doc(db, "users", user.uid));
        if (profileSnap.exists() && profileSnap.data().role === "admin") {
            return true;
        }
    } catch (error) {
        console.warn("Admin role lookup skipped:", error.message);
    }
    return false;
}

// Create a new marketplace listing (omits 'isHidden', 'moderatedBy', 'moderatedAt' to match your Firestore rule)
export async function saveListing(listingData) {
    const user = await getCurrentUser();
    if (!user) {
        throw new Error("Please log in before posting a listing.");
    }

    const cleanListing = { ...listingData };
    delete cleanListing.isHidden;
    delete cleanListing.moderatedBy;
    delete cleanListing.moderatedAt;

    return await addDoc(collection(db, "listings"), {
        ...cleanListing,
        ownerUid: user.uid,
        createdAt: serverTimestamp()
    });
}

// Load all marketplace listings once
export async function loadListings() {
    const q = query(collection(db, "listings"), orderBy("createdAt", "desc"));
    const snapshot = await getDocs(q);
    return snapshot.docs.map((docSnap) => ({
        id: docSnap.id,
        ...docSnap.data()
    }));
}

// Load all listings for Admin moderation
export async function loadAdminListings() {
    return await loadListings();
}

// Send a new inquiry from a buyer to a listing's seller (status starts as "Pending" per your rule)
export async function sendInquiry({ listingId, sellerUid, listingTitle, listingType, sellerName, message }) {
    const user = await getCurrentUser();
    if (!user) {
        throw new Error("Please log in before sending an inquiry.");
    }

    return await addDoc(collection(db, "inquiries"), {
        listingId: String(listingId),
        buyerUid: user.uid,
        sellerUid: String(sellerUid),
        listingTitle: String(listingTitle || ""),
        listingType: String(listingType || "SELL"),
        sellerName: String(sellerName || "QCU Seller"),
        buyerName: user.displayName || user.email || "QCU Student",
        message: String(message || "").trim(),
        status: "Pending",
        reply: "",
        createdAt: serverTimestamp()
    });
}

// Load inquiries received by the current seller
export async function loadSellerInquiries() {
    const user = await getCurrentUser();
    if (!user) {
        throw new Error("Please log in to view received inquiries.");
    }

    const q = query(collection(db, "inquiries"), where("sellerUid", "==", user.uid));
    const snapshot = await getDocs(q);
    return snapshot.docs.map((docSnap) => ({
        id: docSnap.id,
        ...docSnap.data()
    }));
}

// Load inquiries sent by the current buyer
export async function loadBuyerInquiries() {
    const user = await getCurrentUser();
    if (!user) {
        throw new Error("Please log in to view sent inquiries.");
    }

    const q = query(collection(db, "inquiries"), where("buyerUid", "==", user.uid));
    const snapshot = await getDocs(q);
    return snapshot.docs.map((docSnap) => ({
        id: docSnap.id,
        ...docSnap.data()
    }));
}

// Seller reply to a buyer inquiry (only touches allowed keys: reply, status, updatedAt)
export async function replyToInquiry(inquiryId, replyText) {
    const user = await getCurrentUser();
    if (!user) {
        throw new Error("Please log in before replying.");
    }

    return await updateDoc(doc(db, "inquiries", inquiryId), {
        reply: String(replyText || "").trim(),
        updatedAt: serverTimestamp()
    });
}

// Seller updates inquiry status ("Pending", "Accepted", "Declined", or "Completed")
export async function updateInquiryStatus(inquiryId, newStatus) {
    const user = await getCurrentUser();
    if (!user) {
        throw new Error("Please log in before updating status.");
    }

    return await updateDoc(doc(db, "inquiries", inquiryId), {
        status: newStatus,
        updatedAt: serverTimestamp()
    });
}

// Seller marks their listing as Sold or Available (matches your owner update rule)
export async function markListingSold(listingId, isSold = true) {
    const user = await getCurrentUser();
    if (!user) {
        throw new Error("Please log in before updating your listing.");
    }

    return await updateDoc(doc(db, "listings", listingId), {
        isSold: Boolean(isSold),
        soldAt: isSold ? serverTimestamp() : null
    });
}

// Seller unlists or relists their item from the public marketplace (matches your owner update rule)
export async function unlistListing(listingId, isUnlisted = true) {
    const user = await getCurrentUser();
    if (!user) {
        throw new Error("Please log in before unlisting your item.");
    }

    return await updateDoc(doc(db, "listings", listingId), {
        isUnlisted: Boolean(isUnlisted),
        unlistedAt: isUnlisted ? serverTimestamp() : null
    });
}

// Delete a listing (owner or authorized admin UID)
export async function deleteListing(listingId) {
    const user = await getCurrentUser();
    if (!user) {
        throw new Error("Please log in before deleting a listing.");
    }

    return await deleteDoc(doc(db, "listings", listingId));
}

// Admin hide / restore listing (strictly updates only isHidden, moderatedBy, moderatedAt per your rule)
export async function moderateListing(listingId, isHidden) {
    const user = await getCurrentUser();
    if (!user) {
        throw new Error("Please log in as an admin.");
    }

    return await updateDoc(doc(db, "listings", listingId), {
        isHidden: Boolean(isHidden),
        moderatedBy: user.uid,
        moderatedAt: serverTimestamp()
    });
}

// Update current user's own role document in /users/{uid}
export async function updateUserRole(userId, newRole) {
    const user = await getCurrentUser();
    if (!user) {
        throw new Error("Please log in first.");
    }

    return await updateDoc(doc(db, "users", userId), {
        role: newRole
    });
}

// Fetch data for the Admin Command Center while respecting your Firestore read rules
export async function fetchAdminDashboardData() {
    const user = await getCurrentUser();
    if (!user) {
        throw new Error("Please log in as an admin.");
    }

    const listings = await loadListings();

    // Try reading /users collection; if restricted to own UID by rules, build list from own profile + listing sellers
    let users = [];
    try {
        const usersSnap = await getDocs(collection(db, "users"));
        users = usersSnap.docs.map((docSnap) => ({
            id: docSnap.id,
            ...docSnap.data()
        }));
    } catch (err) {
        const userMap = new Map();
        try {
            const ownSnap = await getDoc(doc(db, "users", user.uid));
            if (ownSnap.exists()) {
                userMap.set(user.uid, { id: user.uid, ...ownSnap.data() });
            }
        } catch (ownErr) {
            userMap.set(user.uid, {
                id: user.uid,
                fullName: user.displayName || "Admin Student",
                email: user.email || "",
                role: "admin"
            });
        }

        listings.forEach((item) => {
            if (item.ownerUid && !userMap.has(item.ownerUid)) {
                userMap.set(item.ownerUid, {
                    id: item.ownerUid,
                    fullName: item.seller || "QCU Student",
                    studentNumber: item.section || "",
                    email: "",
                    role: adminUIDs.includes(item.ownerUid) ? "admin" : "student",
                    createdAt: item.createdAt
                });
            }
        });
        users = Array.from(userMap.values());
    }

    // Load inquiries accessible to the signed-in user (as seller or buyer)
    const inquiryMap = new Map();
    try {
        const [sellerInq, buyerInq] = await Promise.all([
            loadSellerInquiries(),
            loadBuyerInquiries()
        ]);
        [...sellerInq, ...buyerInq].forEach((inq) => {
            inquiryMap.set(inq.id, inq);
        });
    } catch (inqErr) {
        console.warn("Admin inquiry fetch note:", inqErr.message);
    }

    return {
        listings,
        users,
        inquiries: Array.from(inquiryMap.values())
    };
}

// Real-time Firestore listeners for listings, active students, and completed deals
export function subscribeToMarketplaceData({
    user,
    onListingsUpdate,
    onListingsError,
    onUsersUpdate,
    onCompletedCountUpdate
}) {
    const listingsQuery = query(collection(db, "listings"), orderBy("createdAt", "desc"));
    const unsubListings = onSnapshot(
        listingsQuery,
        (snapshot) => {
            const listings = snapshot.docs.map((docSnap) => ({
                id: docSnap.id,
                ...docSnap.data()
            }));
            if (onListingsUpdate) onListingsUpdate(listings);

            // Calculate live active students from unique listing owners + current user
            const activeUids = new Set();
            if (user && user.uid) activeUids.add(user.uid);
            listings.forEach((item) => {
                if (item.ownerUid) activeUids.add(item.ownerUid);
            });
            if (onUsersUpdate) onUsersUpdate(activeUids.size);
        },
        (error) => {
            if (onListingsError) onListingsError(error);
        }
    );

    const completedSellerIds = new Set();
    const completedBuyerIds = new Set();
    const emitCompletedCount = () => {
        const merged = new Set([...completedSellerIds, ...completedBuyerIds]);
        if (onCompletedCountUpdate) onCompletedCountUpdate(merged.size);
    };

    const sellerInqQuery = query(collection(db, "inquiries"), where("sellerUid", "==", user.uid));
    const unsubSellerInq = onSnapshot(
        sellerInqQuery,
        (snapshot) => {
            completedSellerIds.clear();
            snapshot.docs.forEach((docSnap) => {
                if (docSnap.data().status === "Completed") {
                    completedSellerIds.add(docSnap.id);
                }
            });
            emitCompletedCount();
        },
        (error) => console.warn("Seller inquiries listener note:", error.message)
    );

    const buyerInqQuery = query(collection(db, "inquiries"), where("buyerUid", "==", user.uid));
    const unsubBuyerInq = onSnapshot(
        buyerInqQuery,
        (snapshot) => {
            completedBuyerIds.clear();
            snapshot.docs.forEach((docSnap) => {
                if (docSnap.data().status === "Completed") {
                    completedBuyerIds.add(docSnap.id);
                }
            });
            emitCompletedCount();
        },
        (error) => console.warn("Buyer inquiries listener note:", error.message)
    );

    return () => {
        unsubListings();
        unsubSellerInq();
        unsubBuyerInq();
    };
}
