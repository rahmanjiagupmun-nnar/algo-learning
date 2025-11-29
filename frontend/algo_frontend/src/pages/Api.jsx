import { useEffect, useState } from "react";

export default function ApiList() {
  const [apis, setApis] = useState([]);
  const [responses, setResponses] = useState({});

  useEffect(() => {
    fetch("http://127.0.0.1:8000/api/users/list/")
      .then(res => res.json())
      .then(data => setApis(data))
      .catch(err => console.error(err));
  }, []);

  const handleTest = async (api) => {
    let options = { method: api.method };
    // Pour les endpoints protégés, ajouter l'en-tête Authorization
    if(api.auth === "JWT"){
      const token = localStorage.getItem("access_token");
      if(!token){
        alert("Token JWT manquant !");
        return;
      }
      options.headers = { Authorization: `Bearer ${token}` };
    }
    try {
      const res = await fetch(`http://127.0.0.1:8000${api.url.replace("<email>", "test@example.com")}`, options);
      const data = await res.json();
      setResponses(prev => ({ ...prev, [api.name]: JSON.stringify(data, null, 2) }));
    } catch (err) {
      setResponses(prev => ({ ...prev, [api.name]: err.message }));
    }
  };

  return (
    <div className="p-4">
      <h1 className="text-2xl font-bold mb-4">Liste des APIs</h1>
      <ul>
        {apis.map((api, index) => (
          <li key={index} className="mb-6 border p-3 rounded shadow">
            <div className="flex justify-between items-center">
              <div>
                <strong>{api.name}</strong> ({api.method}) - <span className="text-sm text-gray-500">{api.auth}</span>
                <p className="text-gray-700">{api.description}</p>
              </div>
              <button
                onClick={() => handleTest(api)}
                className="bg-blue-600 text-white px-3 py-1 rounded hover:bg-blue-700"
              >
                Tester
              </button>
            </div>
            {responses[api.name] && (
              <pre className="bg-gray-100 p-2 mt-2 rounded overflow-x-auto">{responses[api.name]}</pre>
            )}
          </li>
        ))}
      </ul>
    </div>
  );
}
