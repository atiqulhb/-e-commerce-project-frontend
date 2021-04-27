import { useState, useEffect } from 'react'
import styled from 'styled-components'
import { gql, useQuery, useMutation } from '@apollo/client'
import { BsFillTrashFill } from 'react-icons/bs'
import { useLocalState } from './LocalState'
import { QUERY_CART } from '../graphql/queries'
import { useAuth } from '../lib/authentication'

const CHANGE_CART_ITEM_QUANTITY = gql`
  mutation CHANGE_CART_ITEM_QUANTITY($cartItemId: ID!, $newQuantity: Int!){
    changeCartItemQuantity(cartItemId: $cartItemId, newQuantity: $newQuantity){
      quantity
    }
  }

`



const CartItemLayout = styled.div`
	width: 100%;
	height: 50px;
	border-radius: 7.5px;
	box-shadow: 0px 0px 3px 0.5px rgba(0, 0, 0, 0.25);
	margin: 7.5px 0;
	display: flex;
	justify-content: space-around;
	align-items: center;
	img {
		width: 50px;
		height: 100%;
		object-fit: contain;
	}
	svg {
		cursor: pointer;
	}
`

const TitlePriceAndQuantity = styled.div`
	width: auto;
	height: 100%;
	display: flex;
	flex-direction: column;
	justify-content: space-between;
`

const IncreaseDecreaseContainer = styled.div`
	flex: 0.5;
	display: flex;
	flex-direction: column;
	font-size: 24px;
	font-weight: bold;
`
const IncreaseDecrease = styled.div`
	flex: 1;
	display: flex;
	justify-content: center;
	align-items: center;
	cursor: pointer;
	user-select: none;
`

export default function CartItem({ item, userId }) {
	const { user } = useAuth()
	const { removeFromCart, updateCartItemQuantity } = useLocalState()
	const [itemNumber, setItemNumber] = useState(0)
	const [changeCartItemQuantity] = useMutation(CHANGE_CART_ITEM_QUANTITY, { refetchQueries: [ { query: QUERY_CART, variables: { id: user.id } }] })
	useEffect(() => {
		item && setItemNumber(item.quantity)
	},[item.quantity])
	
	async function handleChange() {
		console.log('cartItem', item)
		const res = await changeCartItemQuantity({ variables: { cartItemId: item.id, newQuantity: itemNumber }})
		setItemNumber(res.data.changeCartItemQuantity.quantity)
	}

	return (
		<CartItemLayout>
			<img src={item.item.image.publicUrl} alt=""/>
			<TitlePriceAndQuantity>
		 		<span>{item.item.name.replace(/^(.{10}[^\s]*).*/, "$1") + "\n"}</span>
				<span>{item.item.price} x {itemNumber}</span>
		 	</TitlePriceAndQuantity>
		 	<span>{item.item.price*itemNumber}</span>
	 		<IncreaseDecreaseContainer>
				<IncreaseDecrease onMouseDown={() => { setItemNumber(itemNumber+1)}} onMouseUp={handleChange}>+</IncreaseDecrease>
				<IncreaseDecrease onMouseDown={() => {itemNumber > 1 ?  setItemNumber(itemNumber-1) : null}} onMouseUp={handleChange}>-</IncreaseDecrease>
			</IncreaseDecreaseContainer>
			<BsFillTrashFill
				onClick={async () => {
					const res = await removeFromCart({ variables: { cartItemId: item.id } })
					
				}}
			/>
		</CartItemLayout>
	)
}

