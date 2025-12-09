// // 1. let a = [1, 2, 3];
// // let b = [...a, 4, 5];
// // console.log(b);

// const { useInsertionEffect } = require("react")

// // let a=[1,2,3];
// // let b=[...a,4,5];
// // console.log(b)

// // 2. let nums = [10, 20, 30];
// // let newNums = [5, ...nums, 50];
// // console.log(newNums.length);

// // let nums=[10,20,30,];
// // let newnums=[5,...nums,50];
// // console.log(newnums.length);

// // 3. let x = [7, 8];
// // let y = [...x];
// // y.push(9);
// // console.log(x, y);

// // let x=[7,8];
// // let y=[...x];
// // y.push(9);
// // console.log(x,y);

// // 4. let arr1 = [1, 2];
// // let arr2 = [3, 4];
// // let result = [...arr1, ...arr2];
// // console.log(result[3]);

// // let arr1=[1,2];
// // let arr2=[3,4];
// // let result=[...arr1,...arr2];
// // console.log(result[3]);

// // 5. let data = ["a", "b", "c"];
// // console.log(...data);

// // let data=["a","b","c"];
// // console.log(...data);




// // Given this array

// // let arr = [10, 20, 30, 40, 50];

// // Do the following using for...in loop

// //1. Print all array indexes

// //  let arr=[10,20,30,40,50];
// //  for(let i in arr){

// //      console.log(i)

//  //}
// //2. Print all elements of the array using the index

// //   let arr=[10,20,30,40,50];
// //   for(let i in arr)
// //      console.log(arr[i])


// //3. Print the square of each element

// // let arr=[10,20,30,40,50];
// //  for(let i in arr){

// //      console.log(arr[i]*arr[i])
// //  }
// // 4. Add all elements and print total sum

// // let arr=[10,20,30,40,50];
// //  let sum = 0;
// //  for(let i in arr)
// //     sum = sum + arr[i]
// // console.log(sum)

// //5. Count how many elements are greater than 25

// // let arr=[10,20,30,40,50];
// // let counter=0
// // for(let i in arr)
// //     if(arr[i]>25){
// //         counter=counter+1
// //         console.log(counter)
// //     }
// //6. Print elements that are divisible by 10

// // let arr=[10,20,30,40,50];
// // for(let i in arr){
// //     if(arr[i]%10==0)
// //         console.log(arr[i])

// // }

// // 30-10-25

// // 1️⃣ Given:
// // let nums = [1, 2, 3, 4, 5]
// // Make a new array of double numbers
// // → [2, 4, 6, 8, 10]


// // let nums=[1,2,3,4,5]
// // for(let i in nums)
// //     console.log(nums[i]*2)

// // 2️⃣ Given:
// // let nums = [10, 20, 30]
// // Subtract 5 from each number
// // → [5, 15, 25]

// // let nums=[10,20,30,]
// // for(let i in nums)
// //     console.log(nums[i]-5)

// // 3️⃣ Given:
// // let nums = [2, 4, 6]
// // Divide each number by 2
// // → [1, 2, 3]

// // let nums=[2,4,6]
// // for (let i in nums)
// //     console.log(nums[i]/2)

// // 4️⃣ Given:
// // let nums = [5, 10, 15, 20]
// // Add 10 to each number
// // → [15, 20, 25, 30]

// // let nums=[5,10,15,20]
// // console.log(nums.map(e=>e+10))

// // 5️⃣ Given:
// // let nums = [3, 6, 9]
// // Multiply each by 3
// // → [9, 18, 27]

// // let nums=[3,6,9]
// // console.log(nums.map(e=>e*3))

// // 6️⃣ Given:
// // let nums = [1, 2, 3, 4]
// // Make a new array of square of numbers
// // → [1, 4, 9, 16]

// // let nums=[1,2,3,4]
// // console.log(nums.map(e=>e**2))

// // 7️⃣ Given:
// // let nums = [8, 4, 12]
// // Make half values
// // → [4, 2, 6]

// // let nums=[8,4,12]
// // console.log(nums.map(e=>e/2))

// // 8️⃣ Given:
// // let nums = [7, 14, 21]
// // Find remainder when divided by 5
// // → [2, 4, 1]

// // let nums=[7,14,21]
// // console.log(nums.map(e=>e%5))

// // 9️⃣ Given:
// // let str = ["A", "BB", "CCC"]
// // Create a new array of lengths
// // → [1, 2, 3]

// // let str=["A","BB","CCC"]
// // console.log(str.map( e=>e.length))

// // 🔟 Given:
// // let nums = ["10", "20", "30"]
// // Convert each to number
// // → [10, 20, 30]

// // let nums=["10","20","30"]
// // console.log(nums.map(e=>+e))

// // let str = "12345"
// // 1. Print square of the single numbers

// // let nums="123456"
// // for(let i in nums){
//     //     console.log(nums[i]*nums[i])
        
//     // }
    
// // 2. Multiply every single number with 2
// //  let str="12345"
// //  for(let i in str)
// //     console.log(str[i]*2)

// // 3. Count how many numbers are even
// // let str="12345"

// //  let counter=0
// // for(let i in str){
// //    if (str[i]%2==0)
// //    counter=counter+1
// // }

// // console.log(counter)
// // 4. Count how many numbers are odd

// // let str="12345"
// //  let counter=0
// // for(let i in str){
// //    if (str[i]%2==1)
// //    counter=counter+1
// // }
// // console.log(counter)


// // B.  This is the variable of string and do following questions
// // let str = "6789";

// // 1. Print the cube of every single number.
// //  let str="6789"
// //  for(let i in str)
// //     console.log(str[i]**3)

// // 2. Add 5 to each number and print the result.

// // let str="6789"
// //  for(let i in str)
// //     console.log(Number(str[i]) + 5)

// // 3. Count how many numbers are greater than 7.

// //  let str="6789"
// // let counter=0
// // for(let i in str){
// // if (str[i]>7)
// //     counter=counter+1
// // }
// // console.log(counter)


// // 3/11/25

// // [1,2,3,4]-> aad 2 to every number

// // let a=[1,2,3,4]
// // console.log(a.map(e=>e+2))

// // Given [10,20,30,40] → Divide each number by 10

// //    let a=[10,20,30,40]
// //    console.log(a.map(e=>e/10))

// // 3️⃣ Given ["a", "b", "c"] → Convert to uppercase
      
//     //   let a= ["a", "b", "c"] 
//     //   console.log(a.map(e=>e.toUpperCase()))

    
// // 4️⃣ Given [5,6,7] → Convert each number to its square 

//     //  let a=[5,6,7]
//     //  console.log(a.map(e=>e**2))

// // 5️⃣ Given ["hi","hello"] → Add "!" at the end of each string

//     //    let a=["hi","hello"]
//     //    console.log(a.map(e=>e+"!"))

// // 6️⃣ Given names ["Raj", "Amit", "Neha"] → Convert to "Mr./Ms. <name>"

//     // let name = ["Raj", "Amit", "Neha"]
//     // let newName = name.map(x => (x === "Neha")? "Ms. "+x : "Mr."+x);
//     // console.log(newName);

// // 7️⃣ Given ["apple","banana","mango"] → Return length of each string

// //   let a=["apple","banana","mango"]
// //    let A= a.map(e=>e.length)
// //        console.log(A)

// // 8️⃣ Given [1, 0, -1] → Convert numbers into "positive", "zero", "negative" strings
    
//     // let a=[1,0,-1]
//     // let b= a.map (e=> e > 0 ?  "Positive": e < 0 ?  "negitive":   "zero")

//     //   console.log(b)



// //     Given [1,2,3,4,5] → Keep only even numbers

//         // let a=[1,2,3,4,5]
//         // console.log(a.filter(e=>e%2==0))
      
// // 2️⃣ Given [10, 5, 40, 30] → Keep only numbers greater than 20

//         //   let a=[10, 5, 40, 30]
//         //   console.log(a.filter(e=>e>=20))            

// // 3️⃣ Given ["a","abc","abcd"] → Keep only strings with length > 2

//         // let a=["a","abc","abcd"]
//         // console.log(a.filter(e=>e.length>2 ))

// // 4️⃣ Given [true, false, true] → Keep only true values

//     //  let a=[true, false, true]
//     //  console.log(a.filter(e=>e==true))

// // 5️⃣ Given [5, 10, 15, 20] → Keep only numbers divisible by 10

//     //  let a=[5, 10, 15, 20]
//     //  console.log(a.filter(e=>e%10==0))

// // 6️⃣ Given [100, 200, 30, 40] → Keep only numbers >= 100

//     //   let a=[100, 200, 30, 40]
//     //   console.log(a.filter(e=>e>=100)) 


// // 7️⃣ Given [-5, -1, 0, 3, 7] → Keep only positive numbers

// //    let a= [-5, -1, 0, 3, 7]
// //    console.log(a.filter(e=>e>0))

// // 8️⃣ Given list of ages [12,18,25,8,30] → Keep only adults age >= 18

//     //  let a=[12,18,25,8,30]
//     //  console.log(a.filter(e=>e>=18))



// // 1️⃣ Given:

// // let nums = [1, 2, 3, 4, 5];
// // ➤ Return an array with each number doubled.

// //   let nums = [1, 2, 3, 4, 5]
// //   let a=nums.map(e=>e*2)
// //   console.log(a)

// // 2️⃣ Given:

// // let prices = [100, 200, 300];
// // ➤ Return final prices after adding 10% GST.

// //   let prices = [100, 200, 300]
// //   console.log(prices.map(e=>e+=e*10/100))

// // 3️⃣ Given:

// // let words = ["one", "two", "three"];
// // ➤ Return an array where each word becomes uppercase.

// // let words = ["one", "two", "three"]
// // let b=words.map(e=>e.toUpperCase())
// // console.log(b)

// // 4️⃣ Convert each temperature in °C to °F
// // Formula: F = C * 1.8 + 32
    
//     // let c=[1,2,3,4,]
//     // let b=c.map(e=>e*1.8 + 32)
//     // console.log(b)
    
// // 5️⃣ Given student marks, return "Pass" if mark ≥ 35 else "Fail".

//     // let a=[10,20,30,40,50,60,70,80]
//     // console.log(a.map(e=>e>35 ? "pass": "fail"))


// // ✅ Array .filter() Questions

// // Use .filter() to remove or keep items

// // 1️⃣ Given:

// // let nums = [10, 25, 40, 3, 81];
// // ➤ Return only even numbers.

// //    let nums = [10, 25, 40, 3, 81] 
// //    console.log(nums.filter(e=>e%2==0))

// // 2️⃣ Given:

// // let ages = [12, 18, 22, 16, 30];
// // ➤ Extract ages 18 or above.
  
// //    let ages = [12, 18, 22, 16, 30];
// //    console.log(ages.filter(e=>e<=18))

// // 3️⃣ Given words array
// // ➤ Filter out only words whose length is greater than 3.

//     // let a=["ff","uhek","hdfy","hf","kk","h"]
//     // console.log(a.filter(e=>e.length>3));

// // 4️⃣ Given marks
// // ➤ Keep only marks greater than 50.

//     // let a=[10,20,30,40,60,80,50,90,51]
//     // console.log(a.filter(e=>e>50))

// // 5️⃣ Given prices
// // ➤ Return prices less than or equal to 100.

// // let a=[100,150,450,45,85,62,162,510]
// // console.log(a.filter(e=>e<=100))

// // ✅ Array .forEach() Questions

// // Use .forEach() to log or calculate, but no return array

// // 1️⃣ Print each number multiplied by 3.

//     // let a=[1,2,3,4,5,6]
//     // a.forEach(e=>console.log(e*3))

// // 2️⃣ Print "Hello <name>" for each name in array.

// //   let a=["kk","jk","ks","ts"]
// //    a.forEach(e=>console.log("hello" +" "+ e))

// // 3️⃣ Given marks array, print
// // ➤ "Roll No. X → Marks: Y"

// //    let Rn=[1,2,3,4,5]
// //    let M=[20,30,40,50]
   

// // 4️⃣ Find sum of all numbers using forEach (hint: maintain a variable).

// // let a=[12,30,40,50,20]
// // let sum =0
// // sum=sum+
// // sum.forEach(e=>console.log(e))
// // 5️⃣ Count how many numbers are odd using forEach.

// //    let a=[1,2,3,4,5,6]
// //    a.forEach(e=>{
// //   if (e%2==0){
// //       console.log(e);
// //   }
// //    }
// // )
// // 🔥 Mixed (Moderate Level)

// // Try real-world small tasks ⬇

// // 1️⃣ Given array of students:

// // let students = [
// //   { name: "Aman", marks: 45 },
// //   { name: "Sara", marks: 32 },
// //   { name: "Raj", marks: 75 }
// // ];


// // ➤ a) Extract only the names → (map)

// //      let students = [
// //    { name: "Aman", marks:45 },
// //    { name: "Sara", marks:32 },
// //    { name: "Raj", marks:75 }
// //  ];
 
// //  let b=students.map(students=>students.name)
// //  console.log(b)
   

// // ➤ b) Filter only passing students (≥ 35) → (filter)

// //    let students = [
// //   { name: "Aman", marks:45 },
// //     { name: "Sara", marks:32 },
// //     { name: "Raj", marks:75 }
// //   ];
 
//     //   console.log(students.filter(students=>students.marks>=35))
       
// // ➤ c) Print: "Aman scored 45" → (forEach)
  
// // 2️⃣ Given:

// // let items = [
// //   { item: "Pen", price: 20 },
// //   { item: "Bag", price: 250 },
// //   { item: "Pencil", price: 5 }
// // ];

// // ➤ Create array with discounted prices (10% off) → map

// //      let items = [
// //  { item: "Pen", price: 20 },
// //    { item: "Bag", price: 250 },
// //    { item: "Pencil", price: 5 }
// // ];

// // let b=items.map(items=>
// //     {items=items.price-=items.price*10/100}
// // )
// // console.log(items)


// // ➤ Get items priced more than 10 → filter

// //      let items = [
// //   { item: "Pen", price: 20 },
// //     { item: "Bag", price: 250 },
// //     { item: "Pencil", price: 5 }
// //  ];

// //  console.log(items.filter(items=>items.price>10))

// // ➤ Print each item name → forEach

// // 3️⃣ Given:

// // let numbers = [1, -3, 4, -2, 6];


// // ➤ Keep only positive numbers → filter

// //   let numbers = [1, -3, 4, -2, 6]

// //   console.log(numbers.filter(e=>e>0))

// // ➤ Convert each positive to its square → map

// //   let numbers = [1, -3, 4, -2, 6]
// //   console.log(numbers.map(e=>e**2))

// // ➤ Print each result → forEach



// // 7/11/25

// // 1️⃣ What will be the result of this code? Explain why.

// // let arr = [1, 2, 3];
// // let result = arr.map(num => num + "0");
// // console.log(result);

// //   [10,20,30]

// // 2️⃣ Predict the output:

// // let nums = [10, 20, 30];
// // let res = nums.map((n, i) => i);
// //  console.log(res);

// //    [0,1,2]

// // 3️⃣ Fix this mistake:
// // Why is this returning undefined values?

// //  let items = ["a", "b", "c"];
// //  let x = items.map((item) =>item.toUpperCase()
// //  );
// //  console.log(x);


// // 4️⃣ Does map() change the original array?

// // let a = [2, 4];
// // let b = a.map(x => x * 2);
// // console.log(a);
// // console.log(b);

// //   no

// // 5️⃣ What if the callback does not return anything?

// // let res = [1, 2, 3].map(num => {});
// // console.log(res);

// // 🔹 Array .filter() (Understanding selection)

// // 6️⃣ What will be printed?

// // let numbers = [3, 6, 9, 10, 15];
// // let result = numbers.filter(n => n % 3);
// // console.log(result);

//     //  [10]

// // 7️⃣ Why is this filtering nothing?

// // let arr = ["Apple", "Ball", "Cat"];
// // let res = arr.map((v, i) => i > 5);
// // console.log(res);
 
//    //becsauce there no i >5

// // 8️⃣ What does filter() return when no elements satisfy the condition?

// // let res = [5, 7, 9].filter(num => num > 20);
// // console.log(res);
// //  nothing

// // 9️⃣ Does filter() modify the original array? Explain with output:

// // let x = [1, 2, 3];
// // let y = x.filter(n => n > 1);
// // console.log(x);
// // console.log(y);

// //   x=[1,2,3]
// //   y=[2,3]

// // 🔟 Identify the mistake:

// // let marks = [30, 50, 80];
// // let pass = marks.filter(m => console.log(m > 40));
// // console.log(pass);

//  //[50,80]


// //  Q1️⃣
// // Given an array of numbers, add 5 to each number using .map()
// //  Example: [10, 20, 30] → [15, 25, 35]

// //  let a= [10, 20, 30]
// //  console.log(a.map(e=>e+5))

// // Q2️⃣
// // Take an array of numbers and make a new array with only even numbers using .filter()
// //  Example: [1,2,3,4] → [2,4]

// //   let a=[1,2,3,4]
// //   let b=a.filter(e=>e%2==0)
// //   console.log(b)

// // Q3️⃣
// // Multiply each number by 10 using .map()
// //  Example: [2,3,4] → [20,30,40]

// //   let a=[1,2,3,4]
// //   console.log(a.map(e=>e*10))

// // Q4️⃣
// // Keep only the numbers divisible by 3 using .filter()
// //  Example: [5,6,9,10] → [6,9]

// //   let a=[5,6,9,10]
// //   console.log(a.filter(e=>e%3==0))

// // Q5️⃣
// // Given an array of numbers, subtract 2 from each value using .map()
// //  Example: [8,10,12] → [6,8,10]

// //   let a=[5,6,9,10]
// //   console.log(a.map(e=>e-2))

// // Q6️⃣
// // Filter out numbers greater than 50
// //  Example: [10,60,30,80] → [60,80]

// //   let a=[10,60,30,80]
// //   console.log(a.filter(e=>e>50))

// // Q7️⃣
// // Square each element using .map()
// //  Example: [2,3,5] → [4,9,25]

// //   let a=[10,60,30,80]
// //   console.log(a.map(e=>e**2))

// // Q8️⃣
// // Filter the numbers that are odd
// //  Example: [10,11,12,13] → [11,13]

// //   let a=[10,60,31,83]
// //   console.log(a.filter(e=>e%2==1))

// // Q9️⃣
// // Divide each number by 2
// //  Example: [4,6,10] → [2,3,5]

// //   let a=[10,60,30,80]
// //   console.log(a.map(e=>e/2))

// // Q🔟
// // From an array of marks, keep only marks greater than or equal to 35 (passing students)
// //  Example: [22,35,50,10,40] → [35,50,40]

// //   let a=[22,35,50,10,40]
// //   console.log(a.filter(e=>e>=35))



// // 11/11/2025

// // Task 1 — Filter passing students
// // Concepts: filter(), >=, if
// // const marks = [45, 67, 89, 23, 50, 90];

// // // ✅ Task: Use filter() to get all marks greater than or equal to 50

// //   const marks = [45, 67, 89, 23, 50, 90]
// //   console.log(marks.filter(e=>e>=50))

// // 👉 Expected Output: [67, 89, 50, 90]

// // 🧩 Task 2 — Identify failed students
// // Concepts: filter(), <, if
// // const students = [
// //   { name: "Amit", marks: 35 },
// //   { name: "Priya", marks: 70 },
// //   { name: "Ravi", marks: 48 },
// //   { name: "Neha", marks: 80 }
// // ];

// // // ✅ Task: Use filter() to find all students with marks less than 50

// //   const students = [
// //    { name: "Amit", marks: 35 },
// //    { name: "Priya", marks: 70 },
// //    { name: "Ravi", marks: 48 },
// //    { name: "Neha", marks: 80 }
// //  ];
// // console.log(students.filter(e=>e.marks<50))
// // 👉 Expected Output:
// //  [{ name: "Amit", marks: 35 }, { name: "Ravi", marks: 48 }]

// // 🧩 Task 3 — Check equality of two arrays (length check only)
// // Concepts: ==, ===, if
// // const arr1 = [10, 20, 30];
// // const arr2 = [10, 20, 30];

// // // ✅ Task: Use if condition to check whether arr1 and arr2 are the same array

// //   const arr1 = [10, 20, 30];
// //   const arr2 = [10, 20, 30]
     
// //   if(arr1.length===arr2.length){
// //     console.log("they are same")
// //   }else{
// //   console.log("they are not")}

// // 👉 Hint: Use == and === and note the difference in behavior.

// // 🧩 Task 4 — Tag high scores
// // Concepts: map(), >, if
// // const scores = [50, 78, 95, 40, 88];

// // // ✅ Task: Use map() to create a new array where each score is replaced by:
// // // "High" if > 80, else "Low"

// //     const scores = [50, 78, 95, 40, 88]
// //     let y=scores.map(e=>{
// //     if(e>80){
// //        return"high"
// // }else{return"low"}
// // }) 
// // console.log(y)
// // 👉 Expected Output:
// //  ["Low", "Low", "High", "Low", "High"]

// // 🧩 Task 5 — Compare employee ages
// // Concepts: for...in, >, <, if
// //   const employees = {
// //     raj: 28,
// //     seema: 32,
// //     anil: 26,
// //    rita: 35
// //   }
// //    for(let i in employees)
// //      if(employees[i]<30){
// //          console.log(`${i} is a younger employee`)
// //      }else{console.log("senior employee")}

    

// // // ✅ Task: Using for...in loop, print:
// // // "Young employee" if age < 30
// // // "Senior employee" if age >= 30

// // 👉 Expected Output:
// // raj is a Young employee
// // seema is a Senior employee
// // anil is a Young employee
// // rita is a Senior employee


// // 🧩 Task 6 — Filter even numbers
// // Concepts: filter(), %, ==

// // // ✅ Task: Use filter() to get only even numbers using comparison operator (==)
// // const numbers = [10, 13, 25, 40, 55, 66];
// // console.log(numbers.filter(e=>e%2==0))
  

// // 👉 Expected Output: [10, 40, 66]

// // 🧩 Task 7 — Find students with same marks
// // Concepts: for...in, ===, if

// // // ✅ Task: Print names of students who have marks equal to 50
// // const studentsMarks = { amit: 50, raj: 70, priya: 50, rina: 60 };


// // for (let i in studentsMarks){
// //     if(studentsMarks[i] == 50){
// //         console.log(`${i} has ${studentsMarks[i]} marks`);
//  //   }
//  //}
    
// // 👉 Expected Output:
// // amit has 50 marks
// // priya has 50 marks


// // 🧩 Task 8 — Categorize products by price
// // Concepts: map(), >, <, if
// //  const prices = [99, 150, 200, 49, 120];

// // // ✅ Task: Use map() to return an array of:
// // // "Cheap" if price < 100
// // // "Moderate" if price between 100 and 150
// // // "Expensive" if price > 150

// // const prices = [99, 150, 200, 49, 120]
// // console.log(prices.map(e=>{
// // if(e<100){
// // return("cheap")
// // }if(e>100<150){
// // return("maderate")
// // }else{return("expensive")}
// // }))

// // 👉 Expected Output:
// //  ["Cheap", "Moderate", "Expensive", "Cheap", "Moderate"]

// // 🧩 Task 9 — Filter adults
// // Concepts: filter(), >=, if
// //  const ages = [12, 18, 25, 10, 30];

// // // ✅ Task: Use filter() to return only ages >= 18

// //    console.log(ages.filter(e=>e>=18))

// // 👉 Expected Output: [18, 25, 30]

// // 🧩 Task 10 — Check if two numbers are not equal
// // Concepts: !=, !==, if
 
// // // ✅ Task: Compare a and b using != and !== and log results

  

// // 👉 Expected Output:
// // Using != : false
// // Using !== : true




// // 13/11/2025

// // 🧠 Tasks using && (Logical AND) Operator

// // 1. Task: Check if a number is between 10 and 20.

// // Input: 15

// //   let a=15
// //  if(a>10  &&  a<20)
// //     console.log("number is between 10 and 20")
// // Expected Output: “Number is between 10 and 20”



// // 2. Task: Check if a person is eligible to vote and has an ID.

// // Input: age = 19, hasID = true
// //    if(age>=18 && hasID == true){
// //        console.log("you can vote")

// //    }else{
// //     console.log("you can not vote")
// //    }
   

// // Expected Output: “You can vote”



// // 3. Task: Validate a login if both username and password are correct.

// //  Input: username = "admin", password = "1234"

// //   if(userename="admin"&& password == "1234"){
// //     console.log("login successful")
// //   }

// // Expected Output: “Login successful”



// // 4. Task: Check if a student has passed all subjects.

// // Input: Math = 45, Science = 60, English = 70

// // if( Math >= 36  && Science >= 36 && English >= 36 ){
// //     console.log("student passed all sbjects")
// // }else{console.log("student failed subjects")}

// // Expected Output: “Student passed all subjects”



// // 5. Task: Check if a device is connected and battery level is above 20%.

// // Input: connected = true, battery = 50
  
// //    if(connected=true&&battery>=20){
// //     console.log("device is working properly")
// //    }else{
// //        console.log("device is not working")
// //    }
   
 
// // Expected Output: “Device working properly”


// // ---

// // 🧩 Tasks using if–else Condition

// // 1. Task: Check whether a number is even or odd.

// //  let a=8
// //    if(a%2==0){
// //     console.log("even number")
// //    }else{
// //     console.log("odd number")
// //    }
  
 
// // Expected Output: “Even number”



// // 2. Task: Check if the temperature is hot, cold, or normal.

// // let temperature=32
// // if(temperature<30){
// //     console.log("it's cold")
// // }if(temperature>35){
// //     console.log("it's hot")
// // }else{console.log("it's normal")}

// // Expected Output: “It’s normal”



// // 3. Task: Find the grade of a student based on marks.

// // let studentmark= 82
// //   if(studentmark<85){
// //     console.log("Grade B")
// //   }
// // Expected Output: “Grade B”



// // 4. Task: Find the largest of two numbers.

// // Input: a = 15, b = 9
// // if(a>b){
// //     console.log(`${a} is larger`)
// // }
// // Expected Output: “15 is larger”



// // 5. Task: Check if a year is a leap year or not.

// // Input: year= 2024
// // if(year%4==0){
// //     console.log("leap year")
// // }


// // Expected Output: “Leap year”



// // 6. Task: Determine whether a person is a child, teenager, or adult.

// // Input: age = 16

// //  if(age<13){
// //     console.log("cild")
// //  }if(age>=13&&age<18){
// //     console.log("teenager")
// //  }else{console.log("adult")}
 

// // Expected Output: “Teenager”



// // 7. Task: Check if a number is positive, negative, or zero.

// // Input: number= -5
// // if(number<0){
// //     console.log("Negative")
// // }else if(number>0){
// //     console.log("positive")
// // }else(console.log("zero"))
// // Expected Output: “Negative number”



// // 8. Task: Display discount based on the total shopping amount.

// // Input: total = [1200,700,100,500]
// // discount = 10
// // console.log(total.map(e=>e+=e/10))
// // Expected Output: “You got a 10% discount”



// // 13/11/2025

// // let number=15
// // if(number>10 && number<20){
// //     console.log("number is between 10 and 20")
// // }


// // let number=10
// // if(number%2==0||number%5==0){
// //     console.log("condition is true")
// // }


// // let letter= "j"
// // if(letter !== "a"&&"e"&&"i"&&"o"&&"u"){
// //     console.log("it's not vowel ")
// // }


// // let age=12
// // if(age>18 && age<60){
// //     console.log("eligible age rang")
// // }else{console.log("out of rang")}


// // let a=-5
// // let b=8
// // if(a<0||b<0){
// //     console.log("both are nagitive or one is nagitive")
// // }else if(a==0||b==0){
// //     console.log("one or both are zero")
// // }else if(a>0&&b>0)
// //     {console.log("both are positive")}


// // let a=10
// // if(a%3!=0){
// //     console.log("not divisible by 3")
// // }else if(a%3==0){
// //     console.log("divisible by 3")
// // }


// // const password= "StrongPass1"
// // if(password.length>=8 && password === ""){
// //     console.log("vaild password")

// // }else{console.log("not vaild")}

// // let a=60
// // if((a>=1&&a<=100)||a==500){
// //     console.log("within rang")
// // }else{console.log("not in rang")}


// // let a=8
// // let b=6
// // if((a&&b)%2==0){
// //    console.log("both are even") 
// // }else if((a||b)%2==1){
// //     console.log("both or one is odd")
// // }

// // let a=45
// // let b=70
// // let c=65
// //      if(a>=33&&b>=33&&c>=33){
// //          console.log("passed all subjects")
// //  }

   

// // let a=8
// // if(a%2==0 && a%3!=0){
// //     console.log("valid")
// // }else if(a==0){
// //     console.log("zero")
// // }
// // else{console.log("divisible by both")}


// // let a=-5
// // if((a>0&&a%2==0)){
// //     console.log("even and positive")
// // }else if(a<0&&a%2!=0){
// //     console.log("odd and nagitive")
// // }

// // let age=18
// // let has_id="true"
// // if(age>=18 && has_id=="true"){
// //     console.log("eligible to vote")
// // }else{console.log("not eligible")}

// // let number=30
// // if(!(number>=50 && number<=100)){ 
// //     console.log("outside range")
// // }else{
// //     console.log("inside rang")
// // }

// // let  temperature=-5
// // if( temperature<0 ||  temperature>40){
// //     console.log("Extreme weather")
// // }else{console.log("Normal temperature")}

// // let marks=90
// // let attendance=80
// // if(marks>=85&&attendance>=75){
// //     console.log(" Eligible")
// // }else{console.log("not eligible0")}

// // let a=-20
// // if(a<0&&a>=-10&&a>=10&&a<=10){
// //     console.log("inside range")
// // }else{console.log("out side")}

// // let a=false
// // let b=true
// // if((a==true&&b==true)||a==false&&b==false){
// //     console.log("Condition True")
// // }else{console.log("Condition false")}

// // let a = "user@gmail.com"; 
// // for (let i in a){
// //     if(a[i]=='@' || a[i]=='.'){
// //         console.log("vaild email")
// //     }
// // }


// 19/11/2025

//  let username = "tarun"
//  let password = "1234"
//  let n =(username=="tarun"&&password=="1234")? "correct":"incorrect";
//  console.log(n)

// let age=14
// let n=(age>=18)?"access":"denied"
//     console.log(n)


// let a=550
// let n=(a>500)? a-= a*10/100 :"no discount"
// console.log(n)

// let a=82
// let n=(a>80&&a<89)?"Grade B":"nothing"
// console.log(n)

// let a=isLoggedIn = true
// let n=(isLoggedIn )?"Dashboard visible":"can not login"
// console.log(n)

// let a=username = ""
// let n=(username=="")?"Guest":"no one"
// console.log(n)

//  let name = "Raj"
//  let email = ""
// let n=(name=="Raj" && email =="h")? "invalied" : "form filled"
// console.log(n)

// let isFeatureEnabled = false
// let n=isFeatureEnabled ?"Feature ON":"Feature OFF"
// console.log(n)

// let  theme = "light"
// let n=theme=="dark"?"dark mode on ":(theme=="light")?"light mode on":" "
// console.log(n)


// let  age = 20
// let  n=age<18?"minor":"adult"
// console.log(n)

// let inStock = true, canBackorder = true
// let n =inStock==false && canBackorder==true?"in stcok":inStock==false&&canBackorder==false?"out of stock": inStock==true&& canBackorder==true?"in stock":"" 
// console.log(n)


// let  token = "abc123", sessionActive = true
// let n= token == "abc123" && sessionActive?"Authenticated": "UnAuthenticated" 
// console.log(n)

// let price = -10
// let n= price>=0?"valid price":"invalid price"
// console.log(n)

//  let name =null
// let n=name??"not valid value"
// console.log(n)

// let num=9
// let n=num%2==0?"even number":"odd number"
// console.log(n)

// let amount=999
// let n=amount<999? "Add more items for free shipping":"Free shipping unlocked"
// console.log(n)

// let notifiction=3
// let n=notifiction>0?"Show badge":"No notification"
// console.log(n)

// let  isLoading = true
// let n= isLoading ?"Button disabled":"button active"
// console.log(n)

// let  selectedLanguage = undefined
// let n= selectedLanguage ??"English"
// console.log(n)

// let  role = "admin"
// let  active = true
// let n=role=="admin"&&active==true?"Full access granted":(role!="admin"&&active==true)?"limited access":(active==false)?"access dinied":" "
// console.log(n)

// let age = 20;
// let n=age>=18?"adult":"miron"
// console.log(n)

//  let marks = 32;
// let n=marks>=35?"pass":"fail"
// console.log(n)

//  let stock = 0;
// let n= stock>0?"avialable":"out of stock"
// console.log(n)


//  let temp = 41
//  if(temp<20){
//     console.log("cold")
//  }else
//     if(temp>20&&temp<35){
//         console.log("normal")
//     }else{console.log("hot")}

//  let score = 77;
// if(score>=90){
//     console.log("A")
// }else
//     if(score>=75){
//         console.log("B")
//     }else
//         if(score>=50){
//             console.log("c")
//         }else
//             if(score>=35){
//                 console.log("D")
//             }else{console.log("fail")}

// let loginAttempts = 0
// let password="9"
// if(password=="99999"){
//     console.log("Login successful")
// }else{console.log("wrong password")
//     console.log(`loginAttempts increase by ${loginAttempts=loginAttempts+1}`)
// }

// let userType = "admin";
// let accessLevel = 5;
// if(userType=="admin"&&accessLevel>=5){
//     console.log("Full access")
// }else{console.log("Restricted Access")}

// let username = "";
// let password = "abc123";
// if(username==""){
//     console.log("username required")
// }else
//     if(password.length<6){
//         console.log("Password too short")
//     }else{console.log("Form submitted")}

// let isOnline = true
// let battery = 8
// if(isOnline==true&&battery<10){
//     console.log("Low battery warning")
// }else{console.log("all good")}



// let orderCount = 12;
// let discount = 0;
// if(orderCount>10){
//     console.log("Discount applied: 20%")
// }else
//     if(orderCount>=5&&orderCount<=10){
//         console.log("Discount applied: 10%")
//     }else{console.log("Discount applied: 0%")}



// 22/11/2025 Task 12


// let marks=120;
//   if(marks>=50 && marks<75){
//     console.log("C")
//      } else if(marks>=75&&marks<=89){
//     console.log("B")
//      }else if(marks>=90){
//         console.log("A")
//      }
//   else
//     {console.log("fail")}       

// let num=0
// if(num>0){
//     console.log("positive")
// }
//    else if(num<0)
//     console.log("negitive")

//    else{console.log("zero")}

// let temp=30
// if(temp>=35){
//     console.log("Hot")
// }
// else if(temp<=15){
//     console.log("cold")
// }
// else{
//     console.log("moderate")
// }



// let speed=75
// if(speed>80){
//     console.log("over");
// }else
//    if(speed>=40&&speed<=80){
//     console.log("safe");
//    }else
//    {console.log("too slow");
//    }

// let age= 25
// let haslicense=true
// if(age<18){
//     console.log("not eligible")
// }else
//     if(age>=18&&haslicense==false){
//         console.log("need license")
//     }else{console.log("you can drive")}

// let username ="kk"
// let password=155245
// if(username=="kk"&&password==155245 ){
//     console.log("login")
// }else
//     if(username =="kk"&&password!=155245){
//         console.log("wrong password")
//     }else{console.log("user not found")}

// let num=15
// if(num%3==0&&num%5==0){
//     console.log("FizzBuzz")
// }else
//     if(num%3==0){
//         console.log("Fizz")
//     }else
//         if(num%5==0)
//             console.log("Buzz")
//         else{console.log(num)}

// let bill=5444
// let member=true
// if(member){
//     if(bill>5000){
//         console.log("20%off")
//     }else{console.log("10%off")}
// }else
// if(bill>5000){
//     if(!member){
//         console.log("5%off")
//     }
// }else{console.log("No discount")}
    
// let age=67
// if(age<60){
//     if(age<12)
//         console.log("Child")
//     else{console.log("Standard")}
// }else(console.log("Senior"))

// let emailVerified=true
// let phoneVerified=true
// if(emailVerified){
//     if(phoneVerified){
//         console.log("Account Activated");
//     }
//     else{console.log("Verification Pending")}
// }else
//     if(phoneVerified){

//         console.log("Verification Pending")
//     }else{console.log("not verified")}


// let days=2
// switch(days){
//     case 1:
//         console.log("its Mondsay");break
//     case 2:
//         console.log("its tuesday");break
//     case 3:
//         console.log("its wednesday");break
//     case 4:
//         console.log("its trusday");break        
//     case 5:
//         console.log("its friday");break
//     case 6:
//         console.log("its saturday");break
//     case 7:
//         console.log("its sunday");break
//     case 8:
//         console.log("its sunday");break
//     default:
//         console.log("invalid");break                 
//     }

// let stock=15
// let isblocked="enable"
// if(stock==0){
//     console.log("out of stock")
// }else
//     if(stock>0&&isblocked=="enable"){
//         console.log("enable")
//     }else{console.log("Not available")}


// let score=30
// let isCheated=true

// if((isCheated)){
//     console.log("qulified")
//     if(score>=90){
//         console.log("Topper")
//     }else
//     if(score>=60){let 
//         console.log("Pass")
// }else{console.log("failed")
// }
//  } else if(!isCheated){
//         console.log("disqulified")
//     }
    

// let age=19
// let haspass=true
//     if(age<18){
//         console.log("not allowed")
//     }else
//         if(age>=18&&haspass){
//             console.log( "Entry Granted") 
//         }else{console.log("Pass Required")}

// let item=5
// let totalprice=1500
// if(item==0){
//     console.log("Cart empty")  
// }else
//     if(totalprice>2000){
//         console.log("free shipping")
//     }else
//        {console.log("Shipping Charges Apply")}

// let age=19
// let medicalIssue= true

// if(age<16){
//     console.log("Not Allowed")

// }else if(!medicalIssue){
//     console.log( "Doctor Approval Needed")
// }  else {console.log("Allowed")}

// let dataUsed=50
// if(dataUsed>100)
//     console.log("Plan Suspended")
// else
//     if(dataUsed>80)
//         console.log("Warning: High Usage")
// else
//     if(dataUsed>50)
//         console.log("Consider Upgrade") 
// else
//     console.log("Normal usage")     

// let rain =true
// let temperature=10
// if(rain){
//     if(temperature<10)
//         console.log("Wear Jacket & Carry Umbrella")
// else
//     if(temperature>=10){
//         console.log("Carry Umbrella")
//     }    
// }else
//     if(!rain)
//         if(temperature<10){
//             console.log("wear jacket")
//         }else{console.log( "Normal Day")}

// let a=[1,3,2,5,4,4,4,5,1];
// for(i=a.length-1;i>-1;i--){
//     console.log(a[i])
// }



// for in (accesses the keys) = works on all String, array and Object
// for of (accesses the values) = works on only string and array and not on objects

// let str = "hello world";
// let arr = [1,3,5,2,44];

// let obj = {
//     name:"rajesh",
//     age:22
// } 

// // console.log(obj.age);

// for(let i of obj){
//     // console.log(obj[i]); // When the values are dynamic then we use [] for accessing the properties
//     console.log(i);
// }

// 5/12/2025

// Print only the even numbers.

// let a =[1,2,3,4]
// for(let i of a){
//     if(i%2==0){
//         console.log(i)
//     }
// }

// If a number is greater than 100, stop the loop.

// let i;
// let a=[1,2,3,,511,101]
// for( i of a){
//     if(i>100)
//         break;
// }
// console.log(`${i} this no. is`)

// let digits=0
// let price=[1002,52,500,2000,600,1200,200,50,2,2202]
// for(let i of price){
//     if(i>500){
//      (digits++)
//     }
// } 
// console.log(digits)



// let names=["ahdbfumn","yash","ahdjdjnmit","anjali"]

// for(let i of names){
//     if(i.length >= 5){
//         console.log(i);
//     }
// }

