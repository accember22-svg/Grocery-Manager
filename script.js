console.log("JS is connected");





//PART B 

let groceries = ["Milk" , "Butter" , "Eggs" , "Bread" , "Chocolate"];
let list = prompt("1. Add item, 2. Remove last item, 3. Remove first item, 4. Check if item exists, 5. Remove item by name");

switch (list) {
  case "1":
    let add = prompt("What would you like to add?")
    groceries.push(add)
    break;
  case "2":
   let removelast = prompt("Remove last item")
   groceries.pop(removelast)
    break;
  case "3":
 let removefirst = prompt("Remove first item")
  groceries.shift(removefirst)
    break;
    case "4":
 let Checkitem = prompt("Check an item on the list")
 groceries.includes(Checkitem)
    break;
     case "5":
 let Removecertain = prompt("What item will you remove?")
 if (groceries.indexOf(Removecertain))
alert("item removed!")
 else
    alert("Item not found.")
    break;
}