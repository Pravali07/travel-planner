const DB_NAME = "wanderlist-db";
const DB_VERSION = 1;
const STORE_NAME = "tripPhotos";
const TRIP_INDEX = "tripId";

// Represents one photo stored in IndexedDB.
export type StoredTripPhoto = {
  id: string;
  tripId: number;
  fileName: string;
  mimeType: string;
  blob: Blob;
  createdAt: string;
};

// Reuse the same database connection instead of opening it repeatedly.
let dbPromise: Promise<IDBDatabase> | null = null;

// Open the database and create the object store if it doesn't exist.
function openPhotoDatabase(): Promise<IDBDatabase> {
  if (typeof indexedDB === "undefined") {
    return Promise.reject(
      new Error("IndexedDB is not supported in this browser."),
    );
  }

  if (dbPromise) return dbPromise;

  dbPromise = new Promise((resolve, reject) => {
    const request = indexedDB.open(DB_NAME, DB_VERSION);

    request.onupgradeneeded = () => {
      const database = request.result;

      if (!database.objectStoreNames.contains(STORE_NAME)) {
        const store = database.createObjectStore(STORE_NAME, {
          keyPath: "id",
        });

        // Allows us to retrieve photos belonging to a particular trip.
        store.createIndex(TRIP_INDEX, "tripId", {
          unique: false,
        });
      }
    };

    request.onsuccess = () => {
      const database = request.result;

      database.onversionchange = () => {
        database.close();
        dbPromise = null;
      };

      resolve(database);
    };

    request.onerror = () => {
      dbPromise = null;

      reject(request.error ?? new Error("Unable to open the photo database."));
    };
  });

  return dbPromise;
}

// Wait until an IndexedDB transaction finishes.
function waitForTransaction(transaction: IDBTransaction): Promise<void> {
  return new Promise((resolve, reject) => {
    transaction.oncomplete = () => resolve();

    transaction.onerror = () => {
      reject(transaction.error ?? new Error("Database transaction failed."));
    };

    transaction.onabort = () => {
      reject(
        transaction.error ?? new Error("Database transaction was aborted."),
      );
    };
  });
}

// Save a photo against a particular trip.
export async function saveTripPhoto(
  tripId: number,
  file: File,
): Promise<StoredTripPhoto> {
  const database = await openPhotoDatabase();

  const photo: StoredTripPhoto = {
    id: crypto.randomUUID(),
    tripId,
    fileName: file.name,
    mimeType: file.type,
    blob: file,
    createdAt: new Date().toISOString(),
  };

  const transaction = database.transaction(STORE_NAME, "readwrite");

  const transactionDone = waitForTransaction(transaction);

  transaction.objectStore(STORE_NAME).add(photo);

  await transactionDone;

  return photo;
}

// Retrieve all photos belonging to a particular trip.
export async function getTripPhotos(
  tripId: number,
): Promise<StoredTripPhoto[]> {
  const database = await openPhotoDatabase();

  const transaction = database.transaction(STORE_NAME, "readonly");

  const transactionDone = waitForTransaction(transaction);

  const request = transaction
    .objectStore(STORE_NAME)
    .index(TRIP_INDEX)
    .getAll(tripId);

  const photos = await new Promise<StoredTripPhoto[]>((resolve, reject) => {
    request.onsuccess = () => resolve(request.result);

    request.onerror = () => {
      reject(request.error ?? new Error("Unable to retrieve trip photos."));
    };
  });

  await transactionDone;

  // Display older uploads first.
  return photos.sort(
    (first, second) =>
      new Date(first.createdAt).getTime() -
      new Date(second.createdAt).getTime(),
  );
}

// Permanently delete a photo from IndexedDB.
export async function deleteTripPhoto(photoId: string): Promise<void> {
  const database = await openPhotoDatabase();

  const transaction = database.transaction(STORE_NAME, "readwrite");

  const transactionDone = waitForTransaction(transaction);

  transaction.objectStore(STORE_NAME).delete(photoId);

  await transactionDone;
}


// Delete every photo associated with a trip.
export async function deleteTripPhotos(tripId: number): Promise<void> {
  const database = await openPhotoDatabase();

  const transaction = database.transaction(STORE_NAME, "readwrite");
  const transactionDone = waitForTransaction(transaction);
  const photoIndex = transaction.objectStore(STORE_NAME).index(TRIP_INDEX);
  const request = photoIndex.openCursor(IDBKeyRange.only(tripId));

  request.onsuccess = () => {
    const cursor = request.result;
    if (!cursor) return;

    cursor.delete();
    cursor.continue();
  };

  await transactionDone;
}
