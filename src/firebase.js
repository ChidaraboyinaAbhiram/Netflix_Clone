import { initializeApp } from "firebase/app";
import { createUserWithEmailAndPassword, getAuth, signInWithEmailAndPassword, signOut } from "firebase/auth";
import { addDoc, collection, getFirestore } from "firebase/firestore";
import { toast } from "react-toastify";


const firebaseConfig = {
    apiKey: "AIzaSyCI7jvUkWGJpF2ytpXo0yXdk1n-J7U9Y8s",
    authDomain: "netflix-clone-15bf2.firebaseapp.com",
    projectId: "netflix-clone-15bf2",
    storageBucket: "netflix-clone-15bf2.firebasestorage.app",
    messagingSenderId: "151363709135",
    appId: "1:151363709135:web:9707d2b4afd09774dcefba"
};


const app = initializeApp(firebaseConfig);
const auth = getAuth(app);
const db = getFirestore(app);

const signup = async (name, email, password) => {
    try {
        const res = await createUserWithEmailAndPassword(auth, email, password);
        const user = res.user;
        await addDoc(collection(db, "user"), {
            uid: user.uid,
            name,
            authProvider: "local",
            email,
        })
    } catch (error) {
        console.log(error);
        toast.error(error.code.split('/')[1].split('-').join(" "));
    }
}

const login = async (email, password) => {
    try {
        await signInWithEmailAndPassword(auth, email, password);
    } catch (error) {
        console.log(error);
        toast.error(error.code.split('/')[1].split('-').join(" "));

    }
}

const logout = () => {
    signOut(auth);
}

export { auth, db, login, signup, logout };