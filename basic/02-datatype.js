    //String = (cadena de texto)
    let nombre = "Gomzalo";
    let alias = 'El grande';
    let saludo = `Hola, ${nombre} , tu alias es: ${alias}`;
    console.log(saludo);

    console.log("-------------------");

    //Numeros  = (int, float)

    let age = 40;
    let height = 1.65;
    console.log("Edad: " + age + " Altura: " + height);

    console.log("-------------------");
    //Booleanos = (true, false)

    let isTeacher = true;
    let isStudent = false;
    console.log("Es profesor? " + isTeacher + " Es estudiante? " + isStudent);

    console.log("-------------------");
    
    //undefined = (no definido)
    let undefinedValue;
    console.log("Valor indefinido: " + undefinedValue);

    console.log("-------------------");

    //null = (valor nulo)

    let nullValue = null;
    console.log("Valor nulo: " + nullValue);

    console.log("-------------------");

    //Symbol = (valor unico e inmutable)

    let symboll = Symbol("miSimbolo");
    console.log("Valor simbolo: " + symboll.toString());
    
    console.log("-------------------");

    //BigInt = (numeros enteros muy grandes)

    let bigIntNumber = BigInt(9007199254741991);
    console.log("Valor BigInt: " + bigIntNumber);

console.log("-------------------");

    //Tipo de dato objeto = (coleccion de datos)
    console.log(typeof persona);