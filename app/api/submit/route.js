import { NextResponse } from 'next/server';

// Save submissions to Firebase Firestore
import admin from 'firebase-admin';

const serviceAccount = JSON.parse(process.env.FIREBASE_SERVICE_ACCOUNT_JSON || '{}');

function initFirebase() {
    try {
        if (!admin.apps.length) {
            admin.initializeApp({
                credential: admin.credential.cert(serviceAccount)
            });
        }
        return admin.firestore();
    } catch (err) {
        console.error('Firebase init error:', err);
        throw err;
    }
}

export async function POST(req) {
    try {
        const body = await req.json();
        const { name, email, message } = body;

        if (!name || !email || !message) {
            return NextResponse.json({ ok: false, error: 'Missing fields' }, { status: 400 });
        }

        const db = initFirebase();

        const docRef = await db.collection('contacts').add({
            name,
            email,
            message,
            createdAt: admin.firestore.FieldValue.serverTimestamp(),
        });

        return NextResponse.json({ ok: true, id: docRef.id });
    } catch (err) {
        console.error('Submit API error:', err);
        return NextResponse.json({ ok: false, error: String(err) }, { status: 500 });
    }
}
