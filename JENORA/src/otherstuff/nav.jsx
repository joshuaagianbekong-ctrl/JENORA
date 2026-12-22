import { useState } from 'react';


function Counter(){
    const [count, setCounts] = useState(0);
    return (
        <div>
            <button onClick={() => setCounts(count + 1)}>
                {count}
            </button>
        </div>
    );
}

export default Counter;