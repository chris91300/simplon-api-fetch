//  Crée une fonction permettant de chercher les utilisateurs par leur nom d'utilisateur (username) incomplet

/**
 * function who return the firts user found by username in the array of users
 * username can be incomplete
 * @param {string} username 
 * @param {any} users 
 * @returns the user found or throw an error if no user found
 */
export function getUserByUsername(username, users){
    const userInArray = users.filter(user => user.username.includes(username));
    if(userInArray.length === 0){
        throw new Error("user not found");
    }

    return userInArray.shift();
}