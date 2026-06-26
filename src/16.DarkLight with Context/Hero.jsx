import React, { createContext, useState } from 'react'
import Navbar from './Navbar'
import './index.css'

const ThemeData = createContext();

const Hero = () => {

    const [theme,setTheme] = useState('light')

    function handleTheme(){
        setTheme(prev => prev === 'light' ? 'dark' : 'light');
    }

    return (
        <div className={theme}>
            <ThemeData.Provider value={{theme,handleTheme}}>
                <Navbar />
            </ThemeData.Provider>
            <p>Lorem ipsum dolor sit amet consectetur adipisicing elit. Suscipit praesentium commodi, perferendis impedit adipisci cupiditate alias! Facere minus impedit dicta, harum quisquam commodi blanditiis voluptatem quasi quibusdam corrupti suscipit autem mollitia quis unde maxime provident, nisi vel nihil. Minima veniam molestiae, eos nihil ut deleniti repellat dignissimos quasi, cum dolores quae architecto beatae mollitia error delectus libero dolor id optio omnis temporibus sit nesciunt culpa sed excepturi. Tenetur sed libero, rem perferendis debitis accusantium iste, deserunt autem facilis nisi quod soluta animi sint voluptatum sit excepturi culpa dicta a placeat molestiae veniam? Praesentium, nesciunt excepturi porro nisi obcaecati libero alias, voluptatibus vitae ducimus rerum unde, doloribus eaque provident vero minima facilis iure! Illo sunt repellendus repellat vero voluptatem molestias deserunt architecto at explicabo, similique quod quam? Ratione consequuntur ea, itaque libero nihil voluptatem architecto aperiam aliquam pariatur quisquam, consequatur id non? In eos enim doloremque ex velit? Placeat, sapiente, tenetur aut soluta aliquam sint aperiam repellat alias consequuntur quasi dolor voluptates totam dolores deserunt animi ullam nihil officiis rem molestiae. Officiis consectetur numquam nemo aliquid incidunt quisquam, qui possimus totam ut ipsam tenetur ab reiciendis enim expedita! Nostrum provident placeat modi perspiciatis voluptate officia, commodi hic impedit quas. Deleniti ipsam eos voluptatum alias porro neque blanditiis dolores inventore eum explicabo ad eius id obcaecati, cumque harum recusandae pariatur laudantium excepturi veniam cupiditate quisquam exercitationem aut et praesentium! Saepe, cupiditate? Voluptatum, quae! Error facilis ullam consectetur commodi eius, tempora quas. Deleniti nihil consectetur tenetur praesentium? Magni delectus sit placeat asperiores praesentium nulla maxime laborum consequatur incidunt quos, veniam eius ad quae sapiente molestias a? Voluptates hic quas assumenda quidem porro architecto cumque fugiat, optio enim quisquam consequatur blanditiis ipsa. Sit veniam minus impedit minima ex quibusdam praesentium porro, ullam, vel sapiente ad temporibus eius, accusamus nesciunt rem! Similique quod labore laborum!</p>
        </div>
    )
}

export {ThemeData};
export default Hero
