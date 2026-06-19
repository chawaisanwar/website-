/**
 * WELCOME TO THE VALIDATION DETECTIVE (validation.ts)!
 * 
 * What is this file?
 * Imagine this file is like a security guard at the entrance of a cool club. 
 * Before letting anyone inside (or sending their form to our website), the guard checks their credentials. 
 * If their email looks fake or their phone number is empty, the guard says: "Wait! Please fix this!"
 * 
 * How does it work?
 * We write functions that take input values, check them using rules (like checking for '@' in emails),
 * and return either a success or a helpful error message that tells the user what to fix.
 */

// 1. Let's define what the errors will look like!
// This is a TypeScript interface. It's like a checklist of text fields that can have error messages.
export interface BookingErrors {
  service?: string;
  date?: string;
  time?: string;
  vehicleMake?: string;
  vehicleModel?: string;
  vehicleYear?: string;
  licensePlate?: string;
  clientName?: string;
  clientEmail?: string;
  clientPhone?: string;
}

export interface ContactErrors {
  name?: string;
  email?: string;
  message?: string;
}

/**
 * Checks if an email is formatted correctly.
 * 
 * How it works:
 * It uses a "Regular Expression" (Regex), which is a search pattern.
 * It checks if there are letters, an '@' symbol, more letters, a dot '.', and then a domain (like 'com').
 */
export function isValidEmail(email: string): boolean {
  const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
  return emailRegex.test(email);
}

/**
 * Checks if a phone number is valid.
 * 
 * How it works:
 * It strips out spaces, dashes, and brackets, and counts how many digits are left.
 * If there are at least 7 digits, it says yes!
 */
export function isValidPhone(phone: string): boolean {
  const digits = phone.replace(/\D/g, ""); // Remove anything that is not a number
  return digits.length >= 7; // Must have at least 7 numbers
}

/**
 * Checks if a vehicle year is sensible.
 * 
 * How it works:
 * It converts the year to a number and checks if it is between 1886 (when the first car was made!)
 * and next year (because manufacturers sell next year's model early!).
 */
export function isValidVehicleYear(year: string): boolean {
  const numYear = parseInt(year, 10);
  const currentYear = new Date().getFullYear();
  return !isNaN(numYear) && numYear >= 1886 && numYear <= currentYear + 1;
}

/**
 * Validates the Booking Form inputs.
 * 
 * How it works:
 * It looks at every item in the form checklist. If something is wrong, it adds an error message.
 * If no errors are found, the checklist remains empty, meaning the form is good to go!
 */
export function validateBookingForm(data: {
  service: string;
  date: string;
  time: string;
  vehicleMake: string;
  vehicleModel: string;
  vehicleYear: string;
  licensePlate: string;
  clientName: string;
  clientEmail: string;
  clientPhone: string;
}): BookingErrors {
  const errors: BookingErrors = {};

  // Check if a service was selected
  if (!data.service || data.service.trim() === "") {
    errors.service = "Please select a service from the list.";
  }

  // Check the Date
  if (!data.date) {
    errors.date = "Please pick a date for your appointment.";
  } else {
    const selectedDate = new Date(data.date + "T00:00:00");
    const today = new Date();
    today.setHours(0, 0, 0, 0); // Reset time to compare only dates
    
    if (selectedDate < today) {
      errors.date = "Oops! You cannot travel back in time. Choose today or a future date.";
    } else if (selectedDate.getDay() === 0) {
      // getDay() returns 0 for Sunday
      errors.date = "AutoElite Garage is closed on Sundays for track days. Please choose Monday to Saturday.";
    }
  }

  // Check the Time
  if (!data.time) {
    errors.time = "Please pick an hour for your appointment.";
  } else {
    const [hours, minutes] = data.time.split(":").map(Number);
    if (hours < 8 || (hours >= 18 && minutes > 0)) {
      errors.time = "Our workshop hours are between 8:00 AM and 6:00 PM.";
    }
  }

  // Check the Vehicle Make (like Ferrari, Porsche, Audi)
  if (!data.vehicleMake || data.vehicleMake.trim().length < 2) {
    errors.vehicleMake = "Please specify the vehicle manufacturer (brand).";
  }

  // Check the Vehicle Model (like 911 GT3, R8, Corvette)
  if (!data.vehicleModel || data.vehicleModel.trim().length < 1) {
    errors.vehicleModel = "Please specify the vehicle model name.";
  }

  // Check the Year
  if (!data.vehicleYear) {
    errors.vehicleYear = "Please enter your car's manufacturing year.";
  } else if (!isValidVehicleYear(data.vehicleYear)) {
    errors.vehicleYear = "Enter a valid year between 1886 and next year.";
  }

  // Check the License Plate
  if (!data.licensePlate || data.licensePlate.trim().length < 2) {
    errors.licensePlate = "Please enter your vehicle's license plate number.";
  }

  // Check the Client's Name
  if (!data.clientName || data.clientName.trim().length < 2) {
    errors.clientName = "Please enter your full name.";
  }

  // Check the Client's Email
  if (!data.clientEmail) {
    errors.clientEmail = "Please enter your email address so we can send confirmations.";
  } else if (!isValidEmail(data.clientEmail)) {
    errors.clientEmail = "This email format looks invalid. Make sure it contains an @ and a dot.";
  }

  // Check the Client's Phone Number
  if (!data.clientPhone) {
    errors.clientPhone = "Please enter your phone number.";
  } else if (!isValidPhone(data.clientPhone)) {
    errors.clientPhone = "This phone number is too short. Please enter a valid phone number.";
  }

  return errors;
}

/**
 * Validates the Contact Page Form inputs.
 */
export function validateContactForm(data: {
  name: string;
  email: string;
  message: string;
}): ContactErrors {
  const errors: ContactErrors = {};

  if (!data.name || data.name.trim().length < 2) {
    errors.name = "Please enter your name (at least 2 letters).";
  }

  if (!data.email) {
    errors.email = "Please write your email address.";
  } else if (!isValidEmail(data.email)) {
    errors.email = "That email address doesn't seem to be valid.";
  }

  if (!data.message || data.message.trim().length < 10) {
    errors.message = "Please write a message of at least 10 letters so we know how to help you.";
  }

  return errors;
}
