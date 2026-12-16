import type { CartItem } from "../types/product.js"

export const open = () : Promise<IDBDatabase> => {
    return new Promise<IDBDatabase> ((resolve, reject) => {
    const request = indexedDB.open("ShopEaseDB", 2)

    request.onupgradeneeded = () => {
        const db = request.result
        if(!db.objectStoreNames.contains('cart')){
            db.createObjectStore("cart",{
                keyPath:"id"
            })
        }
        if(!db.objectStoreNames.contains('wishlist')){
            db.createObjectStore("wishlist",{
                keyPath:"id"
            })
        }
    }

      request.onsuccess = () => {
        const db = request.result
        console.log("Database opened successfully")
        resolve(db)  
    }

    request.onerror = () => {
        console.log('Error opening database', request.error)
        reject(request.error)
    }
  })
}


export const addToCart = async(item: CartItem): Promise<void> =>{
 const db = await open()
 const transaction = db.transaction("cart","readwrite")
 const store = transaction.objectStore("cart")
  return new Promise<void>((resolve, reject) => {
   
    transaction.oncomplete = () => {
      resolve();
    };
    transaction.onerror = () => {
      reject(transaction.error);
    };

    transaction.onabort = () => {
      reject(transaction.error);
    };
      store.put(item)
 })


//  - async allows us to use await.
// - await open() waits until the database connection is available.
// - db.transaction() starts a transaction.
// - objectStore() gives us access to the cart store.
// - put(item) inserts or updates the cart record using its ID.
}


export const getCartItems = async(): Promise<CartItem[]>=> {
  const db = await open() 
  const transaction = db.transaction("cart", "readonly")
  const store = transaction.objectStore("cart") 
  const request = store.getAll() 
  return new Promise((resolve, reject) => {
    request.onsuccess = () => {
        resolve(request.result)
    }

    request.onerror = () => {
        reject(request.error)
    }
  })
}

export const getCartItemById = async(id: number): Promise <CartItem | undefined> => {
    const db = await open() 
    const transaction = db.transaction("cart", "readonly")
    const store = transaction.objectStore("cart")
    const request = store.get(id)
    return new Promise((resolve, reject)=> {
        request.onsuccess = () => {
            resolve(request.result)
        }
        request.onerror = () => {
            reject(request.error)
        }
    })
}


export const deleteCartItem = async (id: number): Promise<void> => {
  const db = await open();
  const transaction = db.transaction("cart", "readwrite");
  const store = transaction.objectStore("cart");
 
  return new Promise((resolve, reject) => {
    
    transaction.oncomplete = () => {
      resolve();
    };
    transaction.onerror = () => {
      reject(transaction.error);
    };

    transaction.onabort = () => {
      reject(transaction.error);
    };
     store.delete(id);
 })
 
};

export const updateCartQuantity = async(id: number, newQuantity: number): Promise<void>=>{
 const db = await open();
  const transaction = db.transaction("cart", "readwrite");
  const store = transaction.objectStore("cart");
   const request = store.get(id)
    return new Promise<void>((resolve, reject)=> {
          request.onsuccess = () => {
            const item = request.result;
            if(!item) {
                 reject(new Error("Cart item not found"));
                return;
            }
             store.put({...item, qty: newQuantity})
        }
      transaction.oncomplete = () => {
      resolve()
    };
    transaction.onerror = () => {
      reject(transaction.error);
    };

    transaction.onabort = () => {
      reject(transaction.error);
    };
    })
}

export const addToWishlist = async(id:number): Promise<void> => {
    const db = await open()
    const transaction = db.transaction("wishlist", "readwrite")
    const store = transaction.objectStore("wishlist")
    return new Promise<void>((resolve, reject) => {
        transaction.oncomplete = () => {
            resolve()
        }
        transaction.onerror = () => {
            reject(transaction.error)
        }
        transaction.onabort = () => {
            reject(transaction.error)
        }
        store.put({id})
    })
}

export const getWishlist = async() : Promise<number[]> => {
 const db = await open();
  const transaction = db.transaction("wishlist", "readonly");
  const store = transaction.objectStore("wishlist");
  const request = store.getAll();

  return new Promise((resolve, reject) => {
    request.onsuccess = () => {
      const items = request.result;
      resolve(items.map((item) => item.id));
    };

    request.onerror = () => {
      reject(request.error);
    };
  });
}

export const removeFromWishlist = async(id: number): Promise<void> => {
    const db = await open() 
    const transaction = db.transaction("wishlist", "readwrite")
    const store = transaction.objectStore("wishlist") 

    return new Promise((resolve, reject) => {
        transaction.oncomplete = () => {
            resolve()
        }
        transaction.onerror = () => {
            reject(transaction.error)
        }
        transaction.onabort =() => {
            reject(transaction.error)
        }
        store.delete(id)
    })
}


export const inWishList = async(id: number) : Promise<boolean> => {
  const db = await open();
  const transaction = db.transaction("wishlist", "readonly");
  const store = transaction.objectStore("wishlist");
  const request = store.get(id)
    return new Promise((resolve, reject)=> {
          request.onsuccess = () => {
            const item = request.result;
           resolve(item ? true : false)
        }
       request.onerror = () =>{
        reject(request.error)
      }
    })
}

//below is our helper function that will send the updated cart to our listener 
export const saveCartItems = async (cart: CartItem[]): Promise<void> => {
  const db = await open();
  const transaction = db.transaction("cart", "readwrite");
  const store = transaction.objectStore("cart");

  store.clear();

  cart.forEach((item) => {
    store.put(item);
  });

  return new Promise((resolve, reject) => {
    transaction.oncomplete = () => {
      resolve();
    };

    transaction.onerror = () => {
      reject(transaction.error);
    };

    transaction.onabort = () => {
      reject(transaction.error);
    };
  });
};


// - store.clear() removes the old cart records.
// - forEach() loops through the latest Redux cart.
// - store.put(item) saves each item in IndexedDB.
// - transaction.oncomplete confirms that the changes have been committed.


//below is our helper function that will send the updated wishlist to our listener 
export const saveWishlistItems = async (ids: number[]): Promise<void> => {
  const db = await open();
  const transaction = db.transaction("wishlist", "readwrite");
  const store = transaction.objectStore("wishlist");

  store.clear();

  ids.forEach((id) => {
    store.put({ id });
  });

  return new Promise((resolve, reject) => {
    transaction.oncomplete = () => resolve();
    transaction.onerror = () => reject(transaction.error);
    transaction.onabort = () => reject(transaction.error);
  });
};