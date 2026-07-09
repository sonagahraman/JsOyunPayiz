const payiz = document.getElementById("payiz");
            const arr = [];
            setInterval(yeni, 2000);
            setInterval(dusme, 40);
            function yeni() {
              let id = "y" + arr.length;
              let x = rand(0, innerWidth);
              let olcu = rand(50, 100);
              let y = -1 * olcu;
              let suret = rand(20, 50) / 10;
              arr.push([id, x, y, olcu, suret]);
              payiz.innerHTML += `<div id="${id}"></div>`;
            }
            function rand(min, max) {
              return Math.floor(Math.random() * (max - min + 1)) + min;
            }

            function dusme() {
              for (let i = 0; i < arr.length; i++) {
                let param = arr[i];
                if (param[2] < innerHeight){
                     param[2] += param[4]
                 let yarpaq = document.getElementById(param[0]);
                yarpaq.style.width = param[3] + "px";
                yarpaq.style.height = param[3] + "px";
                yarpaq.style.left = param[1] + "px";
                yarpaq.style.top = param[2] + "px";
                }

              }
            }