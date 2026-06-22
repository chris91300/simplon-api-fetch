//  Crée une fonction qui retourne un tableau de chaînes de caractères contenant les noms complets (name) des utilisateurs


export function getUsersNameInArray(users){
    return users.map(user => user.name);
}