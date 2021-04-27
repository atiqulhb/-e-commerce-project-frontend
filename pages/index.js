import styled from 'styled-components'
import TopBar from '../components/TopBar'
import AllProducts from '../components/AllProducts'

const IndexPageLayout = styled.div`
	width: 100%;
	height: 100%;
`

export default function index() {
	return (
		<IndexPageLayout>
			<AllProducts/>
		</IndexPageLayout>
	)
}