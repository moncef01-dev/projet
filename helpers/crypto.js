import {hash} from "node:crypto"

// const string1 = "sensetiveinfo"
// const string2 = "sensetiveinfo"

// const hash1 = hash("sha1", string1)
// const hash2 = hash("sha1", string2)

// console.log(hash1 === hash2);

function createSecuredPass(password){
    return hash("sha1", password)
}

function checkPassword(encryptedPass, password){
    console.log(typeof password, password);
    const newPassword = hash("sha1", password)
    
    return encryptedPass === newPassword
}


export {
    createSecuredPass,
    checkPassword
}