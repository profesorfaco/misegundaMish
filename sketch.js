            var valor = document.getElementById("pecinco").offsetWidth;

            const selector = document.getElementById("otres");
            window.addEventListener("resize", function () {
                valor = document.getElementById("pecinco").offsetWidth;
            });

            function setup() {
                createCanvas(valor, valor, WEBGL).parent("#pecinco");
                select("#nombre").html("Nombre Apellido");
                select("#aprendizaje").html("frase con lo que quiero aprender");
                noStroke();
            }
            function draw() {
                background(20, 216, 223);
                orbitControl();
                pointLight(255, 255, 255, mouseX, mouseY, 255);
                specularMaterial(255);
                shininess(255);
                fill(20, 216, 223);
                sphere(valor/4);
            }

            function windowResized() {
                resizeCanvas(valor, valor);
            }