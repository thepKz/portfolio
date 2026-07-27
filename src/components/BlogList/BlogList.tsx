import React from "react";
import Reveal from "../Reveal/Reveal";
import blogs from "../../api/blogs";

const BlogList: React.FC = () => {

  return (

    <div className="wpo-blog-wrap">

      <div className="row">

        {blogs.map((blog) => (

          <div key={blog.id} className={blog.col}>

            <Reveal>

              <div className="blog-card">

                <div className="blog-item">

                  {/* IMAGE */}
                  <div className="image left-to-right-light">

                    <img src={blog.image} alt={blog.title} />

                    <div className="blog-tag">
                      <span className="tag">{blog.category}</span>
                    </div>

                  </div>

                  {/* TEXT */}
                  <div className="blog-text">

                    <h2>
                      <a
                        href={blog.url}
                        target="_blank"
                        rel="noopener noreferrer"
                      >
                        {blog.title}
                      </a>
                    </h2>

                    <p>{blog.description}</p>

                  </div>

                </div>

              </div>

            </Reveal>

          </div>

        ))}

      </div>

    </div>
  );
};

export default BlogList;