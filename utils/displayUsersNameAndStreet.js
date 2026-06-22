//  Affiche, pour chaque utilisateur récupéré par cette API, son nom ainsi que son adresse complète, sous la forme : nom, rue, code postal, ville

/**
 * display in terminal the name and the address of each user in the array of users
 * @param {any[]} users list of users
 */
export function displayUsersNameAndStreet(users){
    const cardWith = 30;
    for(const user of users){
        console.log("*".repeat(cardWith))
        console.log("");
        console.log(`Nom : ${user.name}`)
        console.log("");
        console.log(`Rue : ${user.address.street}`)
        console.log("");
        console.log(`Code postal : ${user.address.zipcode}`)
        console.log("");
        console.log(`Ville : ${user.address.city}`)
        console.log("");
        console.log("*".repeat(cardWith))
        console.log("");
        console.log("");

    }
}