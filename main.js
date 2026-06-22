import { displayUsersNameAndStreet } from './utils/displayUsersNameAndStreet.js';
import { getUsers} from './utils/getUsers.js';
import { getUsersNameInArray } from './utils/getUsersNameInArray.js';
import { getUserByEmail } from './utils/getUserByEmail.js';
import { getUserByUsername } from './utils/getUserByUsername.js';


const urlAPi = 'https://jsonplaceholder.typicode.com/users';

const users = await getUsers(urlAPi);


console.log("ON AFFICHE LES NOMS ET ADRESSES DES UTILISATEURS");
console.log("");
displayUsersNameAndStreet(users);

console.log("");
console.log("");
console.log("ON AFFICHE LES NOMS DES UTILISATEURS DANS UN TABLEAU");
console.log("");
console.log(getUsersNameInArray(users));

console.log("");
console.log("");
console.log("ON AFFICHE L'UTILISATEURS PAR EMAIL");
console.log("");
console.log(getUserByEmail("Rey.Padberg@karina.biz", users));

console.log("");
console.log("");
console.log("ON AFFICHE L'UTILISATEURS PAR USERNAME");
console.log("");
console.log(getUserByUsername("Mor", users));

