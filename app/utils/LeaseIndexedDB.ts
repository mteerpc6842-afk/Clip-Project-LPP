// app/utils/indexedDB.ts
import {
  LeaseCircuitItemsJSON,
  LeaseCircuitSpecificationsJSON,
} from "@/app/src/constants/LeaseCircuitInterface";

// Define a type for a record stored in IndexedDB
export type IndexedRecord = {
  id?: number; // auto-incremented key
  spec_id?: number;
  items: LeaseCircuitItemsJSON;
  specs: LeaseCircuitSpecificationsJSON;
};

/**
 * Open or create the IndexedDB database
 */
export const openDB = (): Promise<IDBDatabase> => {
  return new Promise((resolve, reject) => {
    const request = indexedDB.open("leaseCircuitDB", 1);

    request.onupgradeneeded = (event) => {
      const db = (event.target as IDBOpenDBRequest).result;
      if (!db.objectStoreNames.contains("records")) {
        db.createObjectStore("records", {
          keyPath: "id",
          autoIncrement: true,
        });
      }
    };

    request.onsuccess = () => resolve(request.result);
    request.onerror = () => reject(request.error);
  });
};

/**
 * Save a record to IndexedDB
 */
export const saveRecord = async (record: IndexedRecord): Promise<void> => {
  const db = await openDB();
  return new Promise((resolve, reject) => {
    const tx = db.transaction("records", "readwrite");
    const store = tx.objectStore("records");

    store.add(record);

    tx.oncomplete = () => {
      db.close();
      resolve();
    };
    tx.onerror = () => {
      db.close();
      reject(tx.error);
    };
  });
};

/**
 * Get the last inserted record
 */
export const getLastRecord = async (): Promise<IndexedRecord | null> => {
  const db = await openDB();
  return new Promise((resolve, reject) => {
    const tx = db.transaction("records", "readonly");
    const store = tx.objectStore("records");

    const request = store.openCursor(null, "prev"); // get last record
    request.onsuccess = () => {
      const cursor = request.result;
      resolve(cursor?.value || null);
      db.close();
    };
    request.onerror = () => {
      db.close();
      reject(request.error);
    };
  });
};

/**
 * Clear all records from the store
 */
export const clearRecords = async (): Promise<void> => {
  const db = await openDB();
  return new Promise((resolve, reject) => {
    const tx = db.transaction("records", "readwrite");
    const store = tx.objectStore("records");

    store.clear();

    tx.oncomplete = () => {
      db.close();
      resolve();
    };
    tx.onerror = () => {
      db.close();
      reject(tx.error);
    };
  });
};
