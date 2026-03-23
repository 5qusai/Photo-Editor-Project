let upload = document.getElementById('upload');
let download = document.getElementById('download');
let saturate = document.getElementById('saturate');
let contrast = document.getElementById('contrast');
let brightness = document.getElementById('brightness');
let sepia = document.getElementById('sepia');
let grayscale = document.getElementById('grayscale');
let blur = document.getElementById('blur');
let hrotate = document.getElementById('hrotate');
let invert = document.getElementById('invert');
let reset = document.getElementById('reset');
let Img = document.getElementById('Img');

let filters = document.querySelector('.filters');

let sat = document.getElementById('sat');
let con = document.getElementById('con');
let bri = document.getElementById('bri');
let sep = document.getElementById('sep');
let gs = document.getElementById('gs');
let bl = document.getElementById('bl');
let hue = document.getElementById('hue');
let inv = document.getElementById('inv');

let canvas = document.getElementById('canvas');
let context = canvas.getContext('2d');

reset.style.display = 'none';
download.style.display = 'none';
filters.style.display = 'none';

let Arr;
if (sessionStorage.length == 0)
    Arr = [100, 100, 100, 0, 0, 0, 0, 0, null]
else {
    Arr = JSON.parse(sessionStorage.Data);
    reset.style.display = 'block';
    download.style.display = 'block';
    filters.style.display = 'flex';

    Img.src = Arr[8];
    Img.style.display = 'none';

    Img.onload = function() {
        canvas.width = Img.width;
        canvas.height = Img.height;
        context.filter = `saturate(${Arr[0]}%)
                        contrast(${Arr[1]}%)
                        brightness(${Arr[2]}%)
                        sepia(${Arr[3]}%)
                        grayscale(${Arr[4]})
                        blur(${Arr[5]}px)
                        hue-rotate(${Arr[6]}deg)
                        invert(${Arr[7]}%)`;


        context.drawImage(Img, 0, 0, canvas.width, canvas.height);
    }


    sat.textContent = '%' + ' saturation ' + Arr[0];
    con.textContent = '%' + ' contrast ' + Arr[1];
    bri.textContent = '%' + ' brightness ' + Arr[2];
    sep.textContent = '%' + ' sepia ' + Arr[3];
    gs.textContent = ' grayscale ' + Arr[4];
    bl.textContent = ' blur ' + Arr[5] + ' px';
    hue.textContent = ' hue rotate ' + Arr[6] + ' deg';
    inv.textContent = '%' + ' invert ' + Arr[7];

    saturate.value = Arr[0];
    contrast.value = Arr[1];
    brightness.value = Arr[2];
    sepia.value = Arr[3];
    grayscale.value = Arr[4];
    blur.value = Arr[5];
    hrotate.value = Arr[6];
    invert.value = Arr[7];




}


upload.onchange = function() {

    Clear();
    reset.style.display = 'block';
    filters.style.display = 'flex';
    download.style.display = 'block';

    let file = new FileReader();
    file.readAsDataURL(upload.files[0]);
    file.onload = function() {
        Img.src = file.result;
        Arr[8] = Img.src;
        sessionStorage.Data = JSON.stringify(Arr);

        Img.onload = function() {
            canvas.width = Img.width;
            canvas.height = Img.height;
            context.drawImage(Img, 0, 0, canvas.width, canvas.height);
            Img.style.display = 'none';
        }
    }



}

function Set() {


    Arr[0] = saturate.value;
    Arr[1] = contrast.value;
    Arr[2] = brightness.value;
    Arr[3] = sepia.value;
    Arr[4] = grayscale.value;
    Arr[5] = blur.value;
    Arr[6] = hrotate.value;
    Arr[7] = invert.value;

    sat.textContent = '%' + ' saturation ' + Arr[0];
    con.textContent = '%' + ' contrast ' + Arr[1];
    bri.textContent = '%' + ' brightness ' + Arr[2];
    sep.textContent = '%' + ' sepia ' + Arr[3];
    gs.textContent = ' grayscale ' + Arr[4];
    bl.textContent = ' blur ' + Arr[5] + ' px';
    hue.textContent = ' hue rotate ' + Arr[6] + ' deg';
    inv.textContent = '%' + ' invert ' + Arr[7];


    context.filter = `saturate(${Arr[0]}%)
                        contrast(${Arr[1]}%)
                        brightness(${Arr[2]}%)
                        sepia(${Arr[3]}%)
                        grayscale(${Arr[4]})
                        blur(${Arr[5]}px)
                        hue-rotate(${Arr[6]}deg)
                        invert(${Arr[7]}%)`;

    Arr[8] = Img.src;

    context.drawImage(Img, 0, 0, canvas.width, canvas.height);
    sessionStorage.Data = JSON.stringify(Arr);
}

function Clear() {

    saturate.value = 100;
    contrast.value = 100;
    brightness.value = 100;
    sepia.value = 0;
    grayscale.value = 0;
    blur.value = 0;
    hrotate.value = 0;
    invert.value = 0;
    Set();
}



download.onclick = function() {

    download.href = canvas.toDataURL();
}