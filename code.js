// Github version

let mcan = document.getElementById("mcan");
let defaultCanvasSize = 500;
mcan.width = defaultCanvasSize;
mcan.height = defaultCanvasSize;
let mctx = mcan.getContext("2d");
let slidersDiv = document.getElementById("slidersdiv");
let values = [4, 8/39, 3, 12/39, 2, 37/39, 0];
for (let i=0; i<7; i++) {
    let input = document.createElement("input");
    input.type = "range";
    slidersDiv.appendChild(input);
    input.step = 0.001;
    if (i == 6) {
        input.min = 0;
        input.max = 0.05;
    } else if (i%2 == 0) {
        input.min = 0;
        input.max = 10;
    } else {
        input.min = 0;
        input.max = 2;
    }
    input.value = values[i];
    input.addEventListener("input", ()=>{
        values[i] = input.value;
        mcan.width = defaultCanvasSize;
        mcan.height = defaultCanvasSize;
        drawGradient1(mcan, mctx, [redFunc, greenFunc, blueFunc], values[6]);
    });
}
let highQualityButton = document.getElementById("highqualitybutton");
highQualityButton.addEventListener("click", ()=>{
    mcan.width = 4000;
    mcan.height = 4000;
    drawGradient1(mcan, mctx, [redFunc, greenFunc, blueFunc], values[6]);
});

function drawGradient1(can, ctx, funcs, randomness){
    let totalColors = can.width+can.height-1;
    let colors = [];
    for (let i=0; i<totalColors*(1+randomness); i++) {
        let color = [];
        for (let j=0; j<funcs.length; j++) {
            color.push(funcs[j](i/(totalColors-1)));
        }
        colors.push(color);
    }
    let imgdt = new ImageData(can.width, can.height);
    for (let x=0; x<can.width; x++) {
        for (let y=0; y<can.height; y++) {
            let index = y*can.width*4+(can.width-x-1)*4;
            for (let i=0; i<3; i++) {
                imgdt.data[index+i] = colors[x+y+Math.floor(Math.random()*totalColors*randomness)][i];
            }
            imgdt.data[index+3] = 255;
        }
    }
    ctx.putImageData(imgdt, 0, 0);
}

function zigzag(x, period){
    // input a number from 0 to 1 and it outputs a number from 0 to 1
    return (period/2-Math.abs((x%period)-period/2))*2/period;
}

function exponentialZigzagPeaks(x, exponent, period){
    return zigzag(x, period)**exponent;
}

function redFunc(n){
    return exponentialZigzagPeaks(n, ...values.slice(0, 2))*255;
}

function greenFunc(n){
    return exponentialZigzagPeaks(n, ...values.slice(2, 4))*255;
}

function blueFunc(n){
    return exponentialZigzagPeaks(n, ...values.slice(4, 6))*255;
}

drawGradient1(mcan, mctx, [redFunc, greenFunc, blueFunc], values[6]);