import { useEffect, useState } from "react"
import Header from "./components/Header"
import Guitar from "./components/Guitar"
import { db } from "./data/db"


function App() {
  const initialCart = () => {
      const localStorageCart = localStorage.getItem('cart')
      return localStorageCart ? JSON.parse(localStorageCart) : []
    }

    const [data] = useState(db)
    const [cart, setCart] = useState(initialCart)

    const maxItem = 5
    const minItem = 1 
    
  
    useEffect(() => {
      localStorage.setItem('cart', JSON.stringify(cart))
    }, [cart])

    function addToCart(item) {

      const itemExists = cart.findIndex(guitar => guitar.id === item.id)

      if (itemExists >= 0) {
        if(cart[itemExists].quantity >= maxItem) return
        const updateCart = [...cart]
        updateCart[itemExists].quantity ++
        setCart(updateCart)
      } else {
        item.quantity = 1
        setCart([...cart, item])

      }
      
    }
    function removeCart(id){
      setCart(prevCart => prevCart.filter(guitar => guitar.id !== id))
    }

    function incrementQuantity(id) {
      const updateCart = cart.map(item => {
        if (item.id === id && (item.quantity ?? 0) < maxItem) {
          return { ...item, quantity: (item.quantity ?? 0) + 1 }
        }
        return item
      })
      setCart(updateCart)
    }


    function decrementQuantity(id) {
      const updateCart = cart.map(item => {
        if (item.id === id && (item.quantity ?? 0) > minItem) {
          return { ...item, quantity: (item.quantity ?? 0) - 1 }
        }
        return item
      })
      setCart(updateCart)
    }

    function clearCart() {
      setCart([])
    } 


  return (
    <>
    <Header
      cart={cart}
      removeCart={removeCart}
      incrementQuantity={incrementQuantity}
      decrementQuantity={decrementQuantity}
      clearCart={clearCart}
    />
    
    <main className="container-xl mt-5">
        <h2 className="text-center">Nuestra Colección</h2>
        
        <div className="row mt-5">
            {db.map((guitar) => 
              
              <Guitar
                key={guitar.id}
                guitar={guitar}
                setCart={setCart}
                addToCart={addToCart}
              />
            )}

          </div>
    </main>


    <footer className="bg-dark mt-5 py-5">
        <div className="container-xl">
            <p className="text-white text-center fs-4 mt-4 m-md-0">GuitarLA - Todos los derechos Reservados</p>
        </div>
    </footer>
    </>
  )
}

export default App
