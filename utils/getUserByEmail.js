

/**
 * function who return the user who have the same email
 * @param {string} email 
 * @param {any} users 
 * @returns the user found or throw an error if no user found
 */
export function getUserByEmail(email, users){
    const userInArray = users.filter(user => user.email === email);
    if(userInArray.length === 0){
        throw new Error("user not found");
    }

    return userInArray[0];
}