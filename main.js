// 1. Array yaratish (4 ta element)
const arr = ["apple", "banana", "cherry", "melon"];

// 2. Uzunligini chiqarish
console.log("Array uzunligi:", arr.length);
alert("Array uzunligi: " + arr.length);

// 3. Confirm chiqarish
const result = confirm("Agar OK bossangiz, arraydan bitta element o'chiriladi");

// 4. Shartni tekshirish
if (result) {
  arr.pop(); // oxirgi elementni o‘chiradi
  console.log("Element o‘chirildi. Yangi array:", arr);
  alert("Yangi uzunlik: " + arr.length);
} else {
  console.log("Hech narsa o‘zgarmadi:", arr);
  alert("Array o‘zgarmadi, uzunligi: " + arr.length);
}