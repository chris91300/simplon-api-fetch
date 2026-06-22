//  Crée un script JavaScript permettant d'appeler l'API https://jsonplaceholder.typicode.com/users

/**
 * async function who fetch all users from the API
 * @returns 
 */
export async function getUsers(url){
    const response = await fetch(url);
    if(!response.ok){
        throw new Error('Failed to fetch users');
    }
    const data = await response.json();
    return data;
}