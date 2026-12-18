class EventEmitter {
  constructor() {
    this.events = new Map();
  }

  subscribe(eventName, callback) {
    if (this.events.has(eventName)) {
      let value = this.events.get(eventName);
      this.events.set(eventName, value.concat(callback));
    } else this.events.set(eventName, [callback]);
    const self = this;
    return function unsubscribe() {
      const callbacks = self.events.get(eventName);
      let index = callbacks.indexOf(callback);
      if (index !== -1) {
        callbacks.splice(index, 1);
      }
    };
  }

  once(eventName, callback) {
    let unsubscribe;
    const wrapper = (...args) => {
      callback.apply(this, args);
      unsubscribe();
    };
    unsubscribe = this.subscribe(eventName, wrapper);
  }
  emit(eventName, ...args) {
    if (this.events.has(eventName)) {
      for (let i of this.events.get(eventName)) {
        i.apply(this, args);
      }
    }
  }
}

const emitter = new EventEmitter();
//This creates an EventEmitter object and stores its reference in the variable emitter.
console.log("emitter", emitter);
const unsubscribe1 = emitter.subscribe("orderPlaced", () =>
  console.log("Send confirmation mail"),
);
emitter.subscribe("orderPlaced", () => console.log("Update analytics"));
emitter.subscribe("orderCancelled", () =>
  console.log("Cancellation confirmed"),
);
emitter.subscribe("orderPlaced", (orderId, product) => {
  console.log(orderId, product);
});
unsubscribe1();
emitter.emit("orderPlaced", 101, "Laptop");
emitter.emit("orderPlaced");
emitter.emit("orderCancelled");
emitter.once("paymentReceived", () => {
  console.log("Payment confirmation sent");
});

emitter.emit("paymentReceived");
emitter.emit("paymentReceived");
