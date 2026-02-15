//import React from 'react';

function UsoTailwind1() {

  return (
    <>
        {/*Tailwind consiste en definir estilos como los de css pero sin escribir css, usando las clases de utilidad directamente en el html*/}
        <h1 className="text-3xl font-bold underline text-clifford">Hello world!</h1>
        <hr />
        {/*La clase p pone padding, -x es la cantidad (de 0 a 96), poner t/b/l/r especifica la direccion, tambien se pueden elegir valores especificos*/}
        {/*m es igual pero con margin, la mayoria de clases usan este formato al escribir*/}
        <div className='p-2 pt-7 pl-[11px] m-20 mx-[20%-2px]'>hola</div> {/*Se pueden establecer los valores de muchas formas distintas*/}
        {/*En este caso se muestra en el centro porque w significa width y tiene margin auto (h es height)*/}
        <div className='m-auto w-50 h-40'>medio</div>
        <div className='w-[50%]'>por</div> {/*Uso de medidas personalizadas*/}
        <hr />
        {/*text es para una propiedad del texto, orange-500 es un color predefinido de Tailwind, lo mismo pasa con bg que es background, tambien se pueden colores especificos o incluso agregar nuevos en tailwind.config.js*/}
        <p className='text-orange-500 bg-emerald-400'>color</p>
        <p className='text-[#fe55ae] bg-[var(--custom-color1)]'>custom</p> {/*Tambien se pueden usar variables definidas*/}
        <hr /><br />
        <p className='border border-b-red-700 rounded-3xl'>borde</p> {/*Propiedades de borde, la mayoria de propiedades funcionan asi, nombre-<extras>*/}
        <hr />
        {/*Manera facil de agregar ese estilo a todos los child, tambien se podria con ** */}
        <div className="[&_*]:text-red-600"><span>a</span><span>b</span></div> 
        <hr />
        <div className='hover:font-bold before::content-["-"]'>pasa</div> {/*Uso de pseudoclases y pseudoelementos*/}
        <div className="sm:w-8 md:w-10 lg:w-12 xl:w-14 2xl:w-16">responsive</div>{/*Breakpoints responsive que se aplican a partir de cierto ancho de viewport*/}
        <hr />
        <div className='flex items-center justify-between flex-col-reverse gap-4'><div>a</div><div>b</div><div>c</div><div>d</div></div>{/*Uso de algunas propiedades flex*/}
        <div className='grid grid-flow-col grid-rows-4 gap-5'><div>e</div><div>f</div><div>g</div><div>h</div></div>
        <hr />
        <button className="transition-all duration-300 hover:scale-110">animacion</button> {/*Animacion/transicion sencilla*/}
        <hr />
        <form className='flex items-center space-x-6'> {/*Tambien hay clases para formularios*/}
          <input type="number" className='shrink number:border number:border-solid' />
        </form>
        <hr />
        <div className="group block"> {/*Declara un grupo*/}
          <p>parte</p>
          <p className="group-hover:bg-amber-800">parte 2</p> {/*Pseudoclases que afectan a ese grupo pero las propiedades afectan a esta etiqueta*/}
        </div>
        <hr />
        <div className='@container'>
            <div className='@md:bg-amber-700'>aaa</div> {/*Ahora md ya no se refiere al viewport sino al elemento padre*/}
        </div>
        <hr />
        <div className='dark:bg-gray-900'>fondo</div> {/*Pasa eso solo si esta configurado el modo oscuro*/}
        <div className='[&.portrait]:hidden'>solo horizontal</div> {/*Pseudoclases para si el viewport esta horizontal o vertical*/}
        <div className='[&.landscape]:hidden'>solo vertical</div>
        <hr />
        {/*Hay muchas mas clases de utilidad, pero por lo general todas funcionan de la misma manera, simplemente es ver la documentacion a ver que hacen (no tiene sentido explicarlas todas)*/}
        {/*https://tailwindcss.com/docs*/}
        {/*En este repositorio ademas hay un cheatsheet "tailwind_css_cheatsheet.png" bastante util, agradecimientos a Umesh Kadam @umeshmk*/}

    </>
  )
}

export default UsoTailwind1;
