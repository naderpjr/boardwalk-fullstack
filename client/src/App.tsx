import axios from "axios";
import { useEffect, useState } from "react";

function App() {

  const [status, setStatus] = useState<string | null>(null);

  useEffect(() => {
    axios.get("http://localhost:5000/api/health")
      .then((response) => {
        setStatus(response.data.status);
      })
  }, []);

  return (
    <div>
      <p>{JSON.stringify(status)}</p>
    </div>
  )
}

export default App;