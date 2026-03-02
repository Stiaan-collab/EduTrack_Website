let db;
const request = indexedDB.open("EduTrackDB", 1);

request.onerror = function(event) {
    console.error("Database error:", event.target.error);
};

request.onupgradeneeded = function(event) {
    db = event.target.result;

    
    const usersStore = db.createObjectStore("users", { keyPath: "email" });
    usersStore.createIndex("email", "email", { unique: true });
};

request.onsuccess = function(event) {
    db = event.target.result;
};



// Register user
export function registerUser(username, email, password) {
    return new Promise((resolve, reject) => {
        const tx = db.transaction("users", "readwrite");
        const store = tx.objectStore("users");
        const addRequest = store.add({ username, email, password });

        addRequest.onsuccess = () => resolve("Account created successfully!");
        addRequest.onerror = () => reject("Email already registered!");
    });
}

// Login user
export function loginUser(email, password) {
    return new Promise((resolve, reject) => {
        const tx = db.transaction("users", "readonly");
        const store = tx.objectStore("users");
        const getRequest = store.get(email);

        getRequest.onsuccess = function(e) {
            const user = e.target.result;
            if (!user) resolve(false); // Email not found
            else if (user.password === password) resolve(true); // Correct
            else resolve(false); // Wrong password
        };

        getRequest.onerror = () => reject(false);
    });
}



export function getUserEvents(email) {
    return new Promise((resolve, reject) => {
        const tx = db.transaction("users", "readonly");
        const store = tx.objectStore("users");
        const getRequest = store.get(email);

        getRequest.onsuccess = function(e) {
            const user = e.target.result;
            resolve(user?.events || {}); // Return {} if no events
        };

        getRequest.onerror = () => reject({});
    });
}


export function saveUserEvents(email, events) {
    return new Promise((resolve, reject) => {
        const tx = db.transaction("users", "readwrite");
        const store = tx.objectStore("users");
        const getRequest = store.get(email);

        getRequest.onsuccess = function(e) {
            const user = e.target.result;
            if (!user) return reject("User not found");

            user.events = events;
            const updateRequest = store.put(user);
            updateRequest.onsuccess = () => resolve(true);
            updateRequest.onerror = () => reject("Failed to save events");
        };

        getRequest.onerror = () => reject("Failed to retrieve user");
    });
}
