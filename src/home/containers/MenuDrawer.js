import MenuDrawer from '../ui/MenuDrawer'
import { connect } from 'react-redux'

const mapStateToProps = state => {
	let username
	if (state.user === 'Marcus') {
		username = 'mhancock-gaillard'
	} else if (state.user === 'Jordan') {
		username = 'jblake'
	} else if (state.user === 'Owen') {
		username = 'ofoster'
	} else if (state.user === 'Caleb') {
		username = 'creed'
	} else if (state.user === 'Victor') {
		username = 'vlane'
	} else if (state.user === 'Mateo') {
		username = 'mcruz'
	} else if (state.user === 'Nina') {
		username = 'npark'
	} else {
		username = 'agent'
	}
	return {
		"user": username
	}
}

const Container = connect(mapStateToProps)(MenuDrawer)

export default Container
