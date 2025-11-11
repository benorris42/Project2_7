const friend = "BRUTUS";
const shiftValue = 3;
const alphabet = "abcdefghijklmnopqrstuvwxyz";
let encryptedName = "";
for(let i = 0; i < friend.length; i++){
    const char = friend[i];
    const charIndex = alphabet.indexOf(char.toLowerCase());
    const newIndex = (charIndex + shiftValue) % alphabet.length;
    encryptedName += alphabet[newIndex].toUpperCase();
}
// You don't have to know the original length of the word being encrypted, 
// the program will just automatically run for the entire length of the word.

// Using the modulo of alphabet.length ensures the new index remains within the indexes of the alphabet, even if the shifted value
// would go past the letter z by taking the remainder over the length of the alphabet.
