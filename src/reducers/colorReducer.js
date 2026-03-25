

function colorReducer(state = {c: 'red'}, action) {
    switch (action.type) {
        case 'SET_COLOR':
            return {
                ...state,
                c: action.payload
            }
            default:
                return state
          
    }
}
export default colorReducer