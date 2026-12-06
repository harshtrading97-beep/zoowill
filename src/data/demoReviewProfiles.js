import portraits1 from "../assets/demo-reviewers/portraits-1.webp";
import portraits2 from "../assets/demo-reviewers/portraits-2.webp";
import portraits3 from "../assets/demo-reviewers/portraits-3.webp";
import portraits4 from "../assets/demo-reviewers/portraits-4.webp";
import portraits5 from "../assets/demo-reviewers/portraits-5.webp";
import portraits6 from "../assets/demo-reviewers/portraits-6.webp";

// Names follow each portrait sheet from left to right, then top to bottom.
const portraitSheets = [
  {
    src: portraits1,
    names: [
      "Ananya Mehta", "Rohan Rathore", "Ishita Sen",
      "Nilesh Patil", "Kavita Iyer", "Arjun Bhat",
      "Neha Deshpande", "Vikram Sethi", "Riya Nair",
    ],
  },
  {
    src: portraits2,
    names: [
      "Meera Kulkarni", "Sandeep Reddy", "Sana Shaikh",
      "Pranav Joshi", "Shalini Menon", "Ayaan Das",
      "Lakshmi Narayanan", "Harsh Vyas", "Tanvi Rao",
    ],
  },
  {
    src: portraits3,
    names: [
      "Karan Kumar", "Diya Chopra", "Manoj Bansal",
      "Nandini Mukherjee", "Aditya Sahu", "Leena Mathew",
      "Gurpreet Singh", "Avni Kapoor", "Sameer Qureshi",
    ],
  },
  {
    src: portraits4,
    names: [
      "Pooja Dutta", "Dhruv Shah", "Madhavi Naik",
      "Vivek Mishra", "Aditi Chawla", "Naveen Shetty",
      "Geeta Verma", "Kabir Malhotra", "Priya Roy",
    ],
  },
  {
    src: portraits5,
    names: [
      "Siddharth Rao", "Tara Fernandes", "Sanjay Sharma",
      "Sneha Pillai", "Yash Agarwal", "Renuka Pandey",
      "Rohit Mhatre", "Isha Banerjee", "Deepak Soni",
    ],
  },
  {
    src: portraits6,
    names: [
      "Sunita Yadav", "Vivaan Modi", "Radhika Bose",
      "Ajay Ramaswamy", "Nisha Jain", "Varun Tiwari",
      "Rekha Prasad", "Omkar Jadhav", "Simran Kaur",
    ],
  },
];

const profiles = portraitSheets.flatMap(({ src, names }) =>
  names.map((name, index) => ({
    name,
    src,
    position: `${(index % 3) * 50}% ${Math.floor(index / 3) * 50}%`,
  })),
);

// Keep the first five assignments in place and select a sixth without overlap with adjacent products.
const profileOffsetsByPass = [
  [0, 1, 2, 3, 4, 12],
  [0, 6, 12, 18, 24, 30],
];

export function getDemoReviewProfiles(productId) {
  const productIndex = productId - 1;
  const start = productIndex * 5;
  const pass = Math.floor(productIndex / profiles.length) % profileOffsetsByPass.length;

  return profileOffsetsByPass[pass].map((offset) =>
    profiles[(start + offset) % profiles.length],
  );
}
