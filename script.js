const myMsg = document.getElementById('dogTitle')

async function fetchData() {
    const input = document.getElementById('dog-breed').value.toLowerCase().trim();
    const parts = input.replace('-', ' ').split(' ');
    const dogBreed = parts.length === 2
        ? `${parts[1]}/${parts[0]}`
        : parts[0];

    try {
        const response = await fetch(
            `https://dog.ceo/api/breed/${dogBreed}/images/random`
        );

        if (!response.ok) {
            throw new Error("Invalid dog resource");
        }

        const data = await response.json();
        const dogImage = document.getElementById('dogImage');
        dogImage.src = data.message;
        dogImage.style.display = 'block';
        myMsg.innerHTML = "Dog Found!";

    } catch (error) {
        myMsg.innerHTML = "Dog Not Found!";
    }
}





async function createGallery() {
    const inputNumber = Number(document.getElementById('number-choose').value);
    const parentCont = document.getElementById('gallery');

    try {
        const response = await fetch(
            `https://dog.ceo/api/breeds/image/random/${inputNumber}`
        );

        if (!response.ok) throw new Error("Invalid dog resource");

        const data = await response.json();
        console.log(data.message); 

        for (const url of data.message) {
            const childImg = document.createElement('img');
            childImg.className = "dog-image-gallery";
            childImg.src = url;
            parentCont.append(childImg);
        }

    } catch (error) {
        console.log(error);
    }
}