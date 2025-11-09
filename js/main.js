document.addEventListener('DOMContentLoaded', init);

function init(){
    document.body.addEventListener("click", click);
}

function click(){
    const x = Math.round(Math.random());
    const promise = x === 0 ? f1() : f2();
    promise.then(result=>{
        if (x === 0){
            document.body.style.backgroundColor = result;
        }
        else{
            const p = document.createElement("p");
            p.textContent = result;
            let main = document.querySelector("main");
            if (!main){
                main = document.createElement("main");
                document.body.appendChild(main);
            }
            main.appendChild(p);
        }
    }).catch(err=>{
        console.error(err);
    })

}

function f1(){
    return new Promise(resolve=>{
        const delay = 1000+Math.round(Math.random()*1000);
        setTimeout(()=>{
            const hex = "#"+Math.floor(Math.random()*0xffffff).toString(16).padStart(6,"0");
            resolve(hex);
        }, delay);
    });

}

function f2(){
    return new Promise(resolve=>{
        const delay = 1000+Math.round(Math.random()*1000);
        setTimeout(()=>{
            const err = new Error("Random failure!");
            resolve(err);
        }, delay);
    });   
}