import mongoose from "mongoose";
import dotenv from "dotenv";
import bcrypt from "bcryptjs";

// Import All Models
import User from "./models/User.js";
import Appointment from "./models/Appointment.js";
import Contact from "./models/Contact.js";
import DeliveryAssignment from "./models/DeliveryAssignment.js";
import DeliveryPerson from "./models/DeliveryPerson.js";
import Doctor from "./models/Doctor.js";
import Feedback from "./models/Feedback.js";
import Message from "./models/Message.js";
import Order from "./models/Order.js";
import OTP from "./models/OTP.js";
import Payment from "./models/Payment.js";
import Prescription from "./models/Prescription.js";
import Product from "./models/Product.js";
import Rating from "./models/Rating.js";
import Shop from "./models/Shop.js";

dotenv.config();

// SLIIT Specific Data Seed
const seedDatabase = async () => {
  try {
    console.log("Connecting to MongoDB...");
    await mongoose.connect('mongodb+srv://admin:ITPMproject%40..2026@cluster0.8o9mmpy.mongodb.net/sshcs?retryWrites=true&w=majority&appName=Cluster0');
    console.log("MongoDB Connected Successfully.");

    // Clear existing collections to avoid E11000 duplicate key errors
    console.log("Clearing existing collections...");
    await User.deleteMany({});
    await Appointment.deleteMany({});
    await Contact.deleteMany({});
    await DeliveryAssignment.deleteMany({});
    await DeliveryPerson.deleteMany({});
    await Doctor.deleteMany({});
    await Feedback.deleteMany({});
    await Message.deleteMany({});
    await Order.deleteMany({});
    await OTP.deleteMany({});
    await Payment.deleteMany({});
    await Prescription.deleteMany({});
    await Product.deleteMany({});
    await Rating.deleteMany({});
    await Shop.deleteMany({});
    console.log("Existing data cleared.");

    // Pre-hash password for seed users
    const commonPassword = "sliit123"; // FIXED: Passed as plain text because the User model already hashes it in pre-save hook

    console.log("Seeding SLIIT Users...");

    const admin = new User({
      name: "SLIIT System Admin",
      email: "admin@sliit.lk",
      password: commonPassword,
      role: "admin",
      status: "approved",
      phone: "0112413900"
    });
    await admin.save();

    const student1 = new User({
      name: "Kamal Perera",
      email: "it20123456@my.sliit.lk",
      password: commonPassword,
      role: "student",
      status: "approved",
      phone: "0712345678",
      studentId: "IT20123456",
      year: 3,
      semester: 1,
      faculty: "Computing"
    });
    await student1.save();

    const doctorUser = new User({
      name: "Dr. Sunimal Jayasooriya",
      email: "sunimal.j@sliit.lk",
      password: commonPassword,
      role: "doctor",
      status: "approved",
      phone: "0711112222",
      nic: "851234567V",
      medicalRegNumber: "SLMC12345",
      specialization: "General Physician",
      yearsOfExperience: 10,
      hospitalName: "SLIIT Campus Medical Center",
      availableSlots: [
        { day: "Monday", startTime: "09:00", endTime: "12:00" }
      ]
    });
    await doctorUser.save();

    const doctor1 = new Doctor({
      userId: doctorUser._id,
      specialization: "General Physician",
      consultationFee: 1500,
      rating: 5,
      reviewCount: 10
    });
    await doctor1.save();

    const vendor1 = new User({
      name: "SLIIT Canteen Manager",
      email: "canteen@sliit.lk",
      password: commonPassword,
      role: "shop_owner",
      status: "approved",
      phone: "0723334444",
      nic: "801234567V",
      shopName: "SLIIT Main Canteen",
      businessType: "other",
      shopType: "other",
      shopAddress: "Level 1, Main Building, SLIIT Malabe"
    });
    await vendor1.save();

    const deliveryUser = new User({
      name: "Ruwan Delivery",
      email: "ruwan.d@sliit.lk",
      password: commonPassword,
      role: "delivery_person",
      status: "approved",
      phone: "0765556666",
      vehicleType: "bike",
      currentLocation: "Malabe Campus Gate"
    });
    await deliveryUser.save();

    const deliveryPerson1 = new DeliveryPerson({
      userId: deliveryUser._id,
      storeName: "SLIIT Campus Deliveries",
      fullName: deliveryUser.name,
      phone: deliveryUser.phone,
      nic: "901234567V",
      vehicleType: "Bike",
      vehicleNumber: "BCD-1234",
      deliveryArea: "Inside Campus",
      availability: "Available"
    });
    await deliveryPerson1.save();

    console.log("Seeding Shops and Products...");
    const shop1 = new Shop({
      ownerId: vendor1._id,
      name: vendor1.shopName,
      description: "The primary food source inside SLIIT campus.",
      location: "Level 1, Main Building, SLIIT Malabe",
      contactNumber: "0723334444",
      status: "active",
      operatingHours: { open: "07:00 AM", close: "07:00 PM" }
    });
    await shop1.save();

    const product1 = new Product({
      shop: shop1._id,
      storeName: shop1.name, // FIXED storeName missing error
      name: "Chicken Kottu",
      description: "Spicy chicken kottu standard portion",
      price: 450,
      category: "Food",
      stock: 50,
      image: "sample-kottu.jpg",
      isAvailable: true
    });
    await product1.save();

    console.log("Seeding Models based on relationships...");

    // Order
    const order1 = new Order({
      studentId: student1._id.toString(),
      shopName: shop1.name,
      shop: shop1._id,
      items: [
        {
          product: product1._id,
          name: product1.name,
          price: product1.price,
          quantity: 2
        }
      ],
      totalAmount: 900,
      deliveryCharge: 50,
      grandTotal: 950,
      status: "Pending",
      deliveryAddress: "Library 2nd Floor",
      deliveryArea: "Inside Campus",
      telephone: "0712345678",
      email: student1.email
    });
    await order1.save();

    // Delivery Assignment
    const deliveryAssignment1 = new DeliveryAssignment({
      order: order1._id,
      deliveryPerson: deliveryPerson1._id,
      deliveryPersonName: deliveryPerson1.fullName,
      deliveryPersonPhone: deliveryPerson1.phone,
      vehicleType: deliveryPerson1.vehicleType,
      vehicleNumber: deliveryPerson1.vehicleNumber,
      isAvailable: true
    });
    await deliveryAssignment1.save();

    // Payment
    const payment1 = new Payment({
      order: order1._id,
      amount: order1.grandTotal,
      cardType: "Visa",
      nameOnCard: student1.name,
      lastFourDigits: "4242",
      status: "Success"
    });
    await payment1.save();

    // Rating
    const rating1 = new Rating({
      order: order1._id,
      student: student1._id,
      deliveryPerson: deliveryUser._id,
      stars: 5,
      comment: "Fast and fresh!"
    });
    await rating1.save();

    // Appointment
    const appointment1 = new Appointment({
      studentId: student1._id,
      doctorId: doctor1._id,
      patientName: student1.name,
      symptoms: "Fever and Headache",
      date: "2026-04-10",
      timeSlot: "09:00",
      status: "approved"
    });
    await appointment1.save();

    // Prescription
    const prescription1 = new Prescription({
      appointmentId: appointment1._id,
      studentId: student1._id,
      pharmacyId: vendor1._id, // Just using vendor as pharmacy for dummy data
      fileUrl: "https://example.com/prescription.jpg",
      fileType: "image",
      status: "pending"
    });
    await prescription1.save();

    // Message
    const message1 = new Message({
      senderId: student1._id,
      receiverId: doctorUser._id, // Use the user _id for messages
      receiverType: "doctor",
      subject: "Headache consultation follow-up",
      message: "Doctor, I still have a mild headache.",
      status: "pending"
    });
    await message1.save();

    // Feedback
    const feedback1 = new Feedback({
      userId: student1._id,
      targetType: "shop",
      targetId: vendor1._id,
      orderId: order1._id,
      rating: 4,
      comment: "Good food, nice packaging.",
      sentiment: "positive"
    });
    await feedback1.save();

    // Contact
    const contact1 = new Contact({
      name: "Guest User",
      email: "guest@example.com",
      subject: "Inquiry about admissions",
      message: "Hello, when is the next intake?",
      status: "unread"
    });
    await contact1.save();


    // OTP
    const otp1 = new OTP({ email: student1.email, otp: "123456", expiresAt: new Date(Date.now() + 15 * 60 * 1000) });
    await otp1.save();

    console.log("Seeding SLIIT specific data complete!");
    console.log("You can login with email: it20123456@my.sliit.lk and password: sliit123");

    mongoose.connection.close();
    process.exit(0);

  } catch (error) {
    console.error("Error seeding data:", error);
    mongoose.connection.close();
    process.exit(1);
  }
};

if (process.argv[1] && process.argv[1].includes("seed.js")) {
  seedDatabase();
}

export default seedDatabase;


