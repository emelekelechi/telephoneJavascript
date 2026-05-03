// Set the Subject as Telephone
class TelephoneDialer {
  constructor() {
    this.phoneNumbers = new Set();
    this.observers = [];
  }

  // --- My Core Methods ---
  addPhoneNumber(number) {
    this.phoneNumbers.add(number);
  }

  removePhoneNumber(number) {
    this.phoneNumbers.delete(number);
  }

  dialPhoneNumber(number) {
    if (this.phoneNumbers.has(number)) {
      this.notifyObservers(number);
    } else {
      console.log(`Error: Number ${number} must be added before dialing.`);
    }
  }

  // --- Observer Pattern Methods Used ---
  addObserver(observer) {
    this.observers.push(observer);
  }

  removeObserver(observer) {
    this.observers = this.observers.filter(obs => obs !== observer);
  }

  notifyObservers(number) {
    this.observers.forEach(observer => observer.update(number));
  }
}

// The Observer Class
class PhoneObserver {
  constructor(notifyCallback) {
    this.notifyCallback = notifyCallback;
  }

  update(number) {
    this.notifyCallback(number);
  }
}

// --- My Execution ---

const myPhone = new TelephoneDialer();

// First Observer: Prints the phone number
const printerObserver = new PhoneObserver(number => {
  console.log(number);
});

// Second Observer: Prints "Now Dialling [number]"
const dialerObserver = new PhoneObserver(number => {
  console.log(`Now Dialling ${number}`);
});

// Adding observers to the telephone
myPhone.addObserver(printerObserver);
myPhone.addObserver(dialerObserver);

// Add number and dial it
myPhone.addPhoneNumber("2347023232");
myPhone.dialPhoneNumber("2347023232");

