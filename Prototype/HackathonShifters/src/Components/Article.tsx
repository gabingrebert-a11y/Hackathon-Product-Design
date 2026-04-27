import article1 from '../../public/assets/article1.png'
import article2 from '../../public/assets/article2.png'
import article3 from '../../public/assets/article3.png'

function Article() {

    return(
        <div className="article1">

            <img src={article1} alt="" className='image' />

        </div>
    )

}

function Article2() {

    return(
        <div className="article2">

            <img src={article2} alt="" className='image' />

        </div>
    )

}

function Article3() {

    return(
        <div className="article3">

            <img src={article3} alt="" className='image' />

        </div>
    )

}

export {Article, Article2, Article3};