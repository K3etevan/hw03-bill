// bill.js - split the bill between friends
const billText = "87";
const friends = 4;
const wallet = 25;

// 2. billText-ის რიცხვად გადაქცევა
const bill = Number(billText);

// 3. ნაშთი და თითოეული მეგობრის მთელი წილი
const leftover = bill % friends;
const eachShare = (bill - leftover) / friends;

console.log("მთლიანი ანგარიში:", bill);
console.log("თითოეულის წილი:", eachShare);
console.log("ნაშთი:", leftover);

// 4. მეგობრების რაოდენობა ლუწია თუ კენტი
const isEvenFriends = friends % 2 === 0;
console.log("მეგობრების რაოდენობა ლუწია:", isEvenFriends);

// 5. მკაცრი შედარება ===
console.log("ნაშთი უდრის 0-ს:", leftover === 0);

// 6. ორი პირობის შეერთება && ოპერატორით
const canPay = wallet >= eachShare && bill > 0;
console.log("საკმარისი თანხაა და ანგარიში > 0:", canPay);

// 7. Number("ten") შემოწმება
console.log('Number("ten"):', Number("ten"));
// კომენტარი: Number("ten") აბრუნებს NaN-ს (Not-a-Number), რადგან ტექსტი "ten" არ არის რიცხვი და მისი რიცხვად გადაქცევა შეუძლებელია.