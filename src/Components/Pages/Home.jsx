import React, { useEffect, useState } from "react";
import { useSelector } from "react-redux";

import Container from "../Container/Container";
import service from "../../Appwrite/service";
import Postcard from "../Cards/Postcard";

function Home() {
  const [posts, setPosts] = useState([]);

  const authStatus = useSelector((state) => state.auth.status);

  useEffect(() => {
    try {
      service
        .getAllPost([])

        .then((res) => setPosts(res.rows))

        .catch((err) => console.log("err in Home ", err));
    } catch {}
  }, []);

  if (posts.length === 0 || authStatus === false) {
    return (
      <div className="w-full py-8 mt-4 text-center">
        <Container>
          <div className="flex flex-wrap">
            <div className="p-2 w-full">
              <div className="text-center py-10">
                <h1 className="text-4xl font-bold text-gray-800 mb-2">
                  {authStatus ? "No Posts Available" : "Welcome!"}
                </h1>

                <p className="text-gray-500 text-lg p-4">
                  {authStatus
                    ? "Create your first post and start sharing."
                    : "Login to explore posts from the community."}
                </p>
              </div>
            </div>
          </div>
        </Container>
      </div>
    );
  }
  return (
    <div className="w-full py-8">
      <Container>
        <div className="flex flex-wrap">
          {posts.map((post) => (
            <div key={post.$id} className="p-2 w-1/4">
              <Postcard {...post} />
            </div>
          ))}
        </div>
      </Container>
    </div>
  );
}

export default Home;
