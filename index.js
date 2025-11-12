let phones = ['iphone 11', 'iphone 12', 'iphone 13'];
let prices = [400, 500, 600];

function displayPhones() {
   console.clear();

    phones.forEach((phone, index) => {
    console.log(`${index + 1}. Phone name is: ${phone} => Price is: ${prices[index]}`);
    })

}

function addPhone() {
    let phoneName = prompt('enter phone name');
    let phonePrice = +prompt('enter phone price');

    phones.push(phoneName);
    prices.push(phonePrice);

    displayPhones();
    Swal.fire({
        position: "top-end",
        icon: "success",
        title: "Phone Added Successfully..!",
        showConfirmButton: false,
        timer: 1500
    });
}

function updatePhone() {
    let phoneIndex = +prompt('enter phone index to update');
    let updatedPhone = prompt('enter phone name updated');
    let updatedPrice = +prompt('enter phone price updated');

    phones.splice(phoneIndex - 1, 1, updatedPhone);
    prices.splice(phoneIndex - 1, 1, updatedPrice);

    displayPhones();
    Swal.fire({
        position: "top-end",
        icon: "success",
        title: "Phone Updated Successfully..!",
        showConfirmButton: false,
        timer: 1500
    });
}

function deletePhone() {
    let phoneIndex = +prompt('enter phone index to delete');

    phones.splice(phoneIndex - 1, 1);
    prices.splice(phoneIndex - 1, 1);

    displayPhones();
    Swal.fire({
        position: "top-end",
        icon: "success",
        title: "Phone Deleted Successfully..!",
        showConfirmButton: false,
        timer: 1500
    });
}