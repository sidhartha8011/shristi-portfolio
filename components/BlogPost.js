import Link from "next/link";
import { Fragment } from "react";

const BlogPost = ({
  dark = true,
  color = "color",
  singleUrl = "blog-single",
  blogPosts = [
    {
      image: "1.webp",
      tag: "CASE STUDY",
      date: "18 Mar 2024",
      title: "Designing for Defense: Reducing Cognitive Load in UAV Ops",
    },
    {
      image: "2.webp",
      tag: "BETTINGATOR PROJECT",
      date: "18 Mar 2024",
      title: "The Art of Dark Mode: UI Patterns for Sports Analytics",
    },
    {
      image: "3.webp",
      tag: "BLOOMVEST PROJECT",
      date: "18 Mar 2024",
      title: "Building Trust in Fintech through Clean UI Modules",
    },
    {
      image: "4.webp",
      tag: "JIA RESORT PROJECT",
      date: "18 Mar 2024",
      title: "Eco-Conscious Digital Design: Using Earthy Palettes",
    },
  ],
  imgBaseUrl = "images/blog/",
}) => (
  <Fragment>
    {blogPosts.map((post, index) => (
      <div key={index} className="col-lg-6">
        <div className="relative">
          <div className="row g-4 align-items-center">
            <div className="col-sm-3">
              <div className="post-image">
                <img
                  alt="image"
                  src={`${imgBaseUrl}${post.image}`}
                  className="lazy"
                />
              </div>
            </div>
            <div className="col-sm-9">
              <div className="mb-2">
                <div className="d-inline fs-14 fw-bold me-3">
                  <i
                    className={`icofont-tag ${dark ? "text-white" : ""
                      } ${color} me-2`}
                  />
                  {post.tag}
                </div>
                <div className="d-inline fs-14 fw-600">
                  <i
                    className={`icofont-ui-calendar ${dark ? "text-white" : ""
                      } ${color} me-2`}
                  />
                  {post.date}
                </div>
              </div>
              <h4>
                <Link href={`/${singleUrl}`}>{post.title}</Link>
              </h4>
            </div>
          </div>
        </div>
      </div>
    ))}
  </Fragment>
);

export default BlogPost;
