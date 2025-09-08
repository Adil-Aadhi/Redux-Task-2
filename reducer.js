

export function CounterReducer(state=0,action){
            switch(action.type){
                case "INCREAMENT":
                    return state+1
                case "DECREMENT":
                    return state-1
                default:
                    return state;
            }
        }

      export  function ColorReducer(state="white",action){
            switch(action.type){
                case "SET_COLOR":
                    return state=action.payload;
                default:
                    return state;
            }

        }