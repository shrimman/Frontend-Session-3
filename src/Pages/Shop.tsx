import { Button } from '../components/ui/button'
import { Link } from 'react-router-dom'
function Shop() {
    return (
        <>
            <div className='bg-center caret-amber-300' >Welcome to our ECOMMERCE WEBSITE</div>
            <Link to="/shop/products">
                <Button >Shop Now</Button>
            </Link>
        </>
    )
}

export default Shop