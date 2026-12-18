const events = new Map();

function subscribe(eventName, callback) {
  if (events.has(eventName)) {
    let value = events.get(eventName);
    events.set(eventName, value.concat(callback));
  } else {
    events.set(eventName, [callback]);
  }
}

function emit(eventName) {
  if (events.has(eventName)) {
    let cb = events.get(eventName);
    for (let c of cb) c();
  }
}

const callback1 = () => console.log("Send confirmation mail");
const callback2 = () => console.log("Update analytics");

subscribe("orderPlaced", callback1);
subscribe("orderPlaced", callback2);

subscribe("orderCancelled", () => console.log("Cancel Order"));
emit("orderPlaced");

emit("orderCancelled");
