//how to declare string

let str1='Iam string using single quotes'
console.log(str1);
console.log(typeof str1);

let str2="I am string using double quotes"
console.log(str2);
console.log(typeof str2);

let str3=`Iam string using back tick`
console.log(str3);
console.log(typeof str3);

//how to know the length of the string- variableName .length(it is properly not function so dont use())
console.log(str1.length);
console.log(str2.length);
console.log(str3.length);

//methods of string
//1.toUppercase90-it is used to convert any string into uppercasean it will return new string
//it will not modify the original string

let sname="dev"
console.log(sname.toUpperCase());
console.log(sname);

let upper=sname.toUpperCase();
console.log(upper);


//2.tuLowerCase
let city="CHENNAI"
let lower=city.toLowerCase()

console.log(lower);
console.log(city);

let myName="DeV";
console.log(myName);
console.log(myName.toLowerCase());
console.log(myName.toUpperCase());

//3.trim()--It is used to remove the whitespace from the sides of the string  and it will return one new string.
//trimStart()-It is used to remove whitespace present at the strating of the string.
//trinEnd()-It is uded to remove whitespace present in ending of the string

let str4="       hey Hello  "
console.log(str4);
console.log(str4.length);

let str5=str4.trim()
console.log(str5);
console.log(str5.length);

//4.indexOf() --it is used to know the index of the given string .By default it will tahe the first occurence of the given string.

let msg="Good Morning";
console.log(msg.indexOf("o"));
console.log(msg.indexOf("morning"));

//it will return -1 if the given string id not present in the string
console.log(msg.indexOf("m"));-1

//.lastIndexOf()-it will return the last occurence index o fthe gioven string
console.log(msg.lastIndexOf("o"));//6

//6.includes()-It is usef to check whether the given srting is present or not if it is oresent it will return true else return false
console.log(msg.includes("good"));//true
console.log(msg.includes("good"));//false

//7.charAt()-It is used to get the character whivch is present in the given index
// it wi return empty space if the given index isnot present 

console.log(msg.charAt(3));//d
console.log(msg.charAt(29));//space
console.log(msg.charAt(8));//n

//8.concat()- It is used to combine two or more than two string it will return one new string.
//By using ,we can concat more than 1 string it can also be empty string(" ")

let msg1="Hello everyone"
let msg2="how are you"
console.log(msg1);
console.log(msg2);
console.log(msg1.concat(msg2));
console.log(msg1.concat(" ",msg2," ?"));

//9.replace()-it will replace the first occurence of gien string or char with replace value
//it will retrn new string

let msg3="Bangalore"
let replaceMsg3=msg3.replace("a","@")
console.log(replaceMsg3);

//10.replaceAll()-it will replace all the occurence of given string or char with replace value
let replaceAllMsg3=msg3.replaceAll("a","$")
console.log(replaceAllMsg3);