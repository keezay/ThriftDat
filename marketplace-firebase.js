
import { auth, db } from "./firebase.js";
import {
    onAuthStateChanged
} from "https://www.gstatic.com/firebasejs/13.4.0/firebase-auth.js";
import {
    collection,
    addDoc,
    getDocs,
    query,
    orderBy,
    where,
    serverTimestamp,
    deleteDoc,
    doc,
    updateDoc
} from "https://www.gstatic.com/firebasejs/13.4.0/firebase-firestore.js";

     export function getCurrentUser() {
    return new Promise((resolve) => {
        const unsubscribe = onAuthStateChanged(auth, (user) => {
            unsubscribe();
            resolve(user);
        });
    });
}

export async function saveListing(listingData) {
    const user = await getCurrentUser();

    if (!user) {
        throw new Error("Please log in before posting a listing.");
    }

    return await addDoc(collection(db, "listings"), {
        ...listingData,
        ownerUid: user.uid,
        createdAt: serverTimestamp()
    });
}

export async function loadListings() {
    const q = query(
        collection(db, "listings"),
        orderBy("createdAt", "desc")
    );

    const snapshot = await getDocs(q);

    return snapshot.docs.map((document) => ({
        ...document.data(),
        id: document.id
    }));
}

  export async function loadAdminListings() {
    const q = query(
        collection(db, "listings"),
        orderBy("createdAt", "desc")
    );

    const snapshot = await getDocs(q);

    return snapshot.docs.map((document) => ({
        ...document.data(),
        id: document.id
    }));
}

export async function sendInquiry(inquiryData) {
    const user = await getCurrentUser();

    if (!user) {
        throw new Error("Please log in before sending an inquiry.");
    }

    return await addDoc(collection(db, "inquiries"), {
        ...inquiryData,
        buyerUid: user.uid,
        status: "Pending",
        reply: "",
        createdAt: serverTimestamp()
    });
}
export async function loadSellerInquiries() {
    const user = await getCurrentUser();

    if (!user) {
        throw new Error("Please log in first.");
    }


    const q = query(
        collection(db, "inquiries"),
        where("sellerUid", "==", user.uid)
    );

    const snapshot = await getDocs(q);

    return snapshot.docs.map(document => ({
        ...document.data(),
        id: document.id
    }));
}
export async function loadBuyerInquiries() {
    const user = await getCurrentUser();

    if (!user) {
        throw new Error("Please log in first.");
    }

    const q = query(
        collection(db, "inquiries"),
        where("buyerUid", "==", user.uid)
    );

    const snapshot = await getDocs(q);

    return snapshot.docs.map(document => ({
        ...document.data(),
        id: document.id
    }));
}

export async function replyToInquiry(inquiryId, replyText) {
    const user = await getCurrentUser();

    if (!user) {
        throw new Error("Please log in first.");
    }

    if (!inquiryId || typeof inquiryId !== "string") {
        throw new Error("Invalid inquiry ID.");
    }
    const allowedStatuses = [
        "Pending",
        "Accepted",
        "Declined",
        "Completed"
    ];
    
   const trimmedReply = replyText.trim();

    if (!trimmedReply) {
        throw new Error("Reply cannot be empty.");
    }

    const inquiryRef = doc(db, "inquiries", inquiryId);

    await updateDoc(inquiryRef, {
        reply: trimmedReply,
        updatedAt: serverTimestamp()
    });
}
export async function updateInquiryStatus(inquiryId, newStatus) {
    const user = await getCurrentUser();

    if (!user) {
        throw new Error("Please log in first.");
    }

    const allowedStatuses = [
        "Pending",
        "Accepted",
        "Declined",
        "Completed"
    ];

    if (!allowedStatuses.includes(newStatus)) {
        throw new Error("Invalid inquiry status.");
    }

    const inquiryRef = doc(db, "inquiries", inquiryId);

    await updateDoc(inquiryRef, {
        status: newStatus,
        updatedAt: serverTimestamp()
    });
}

export async function deleteListing(listingId) {
    const user = await getCurrentUser();

    if (!user) {
        throw new Error("Please log in first.");
    }

    await deleteDoc(doc(db, "listings", listingId));
}

export async function moderateListing(listingId, isHidden) {
    const user = await getCurrentUser();

    if (!user) {
        throw new Error("Please log in first.");
    }

    if (typeof isHidden !== "boolean") {
        throw new Error("Invalid moderation status.");
    }

    await updateDoc(doc(db, "listings", listingId), {
        isHidden: isHidden,
        moderatedBy: user.uid,
        moderatedAt: serverTimestamp()
    });
}