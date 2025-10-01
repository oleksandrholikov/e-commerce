import { Breadcrumbs as MUIBreadcrumbs, Link, Typography } from "@mui/material";
import { useLocation, useNavigate } from "react-router-dom";

const Breadcrumbs = (params) => {
  const location = useLocation();
  const navigate = useNavigate();
  const pathnames = location.pathname.split("/").filter((x) => x);

  const renamedPathname = [];

  for (let i = 0; i < pathnames.length; i++) {
    if (pathnames[i] === "product_infos" && pathnames[i + 1]) {
      renamedPathname.push(params.product);
      console.info(renamedPathname);
      break;
    } else if (pathnames[i - 1] !== "product_infos") {
      renamedPathname.push(pathnames[i]);
      // console.log("bye minid");
        // console.log(renamedPathname);
    }
  }

  return (
    <div role="presentation">
      <MUIBreadcrumbs aria-label="breadcrumb" className="px-8 py-4">
        {renamedPathname.length > 0 ? (
          <Link
            underline="hover"
            color="inherit"
            className="cursor-pointer"
            onClick={() => navigate("/")}
          >
            Accueil
          </Link>
        ) : (
          <Typography color="text.primary">Accueil</Typography>
        )}

        {renamedPathname.map((name, index) => {
          const isLast = index === renamedPathname.length - 1;

          return isLast ? (
            <Typography
              key={index}
              color="text.primary"
              className=" select-none capitalize"
            >
              {name}
            </Typography>
          ) : (
            <Link
              key={index}
              underline="hover"
              color="inherit"
              className="cursor-pointer capitalize"
              onClick={() =>
                navigate(`/${renamedPathname.slice(0, index + 1).join("/")}`)
              }
            >
              {name}
            </Link>
          );
        })}
      </MUIBreadcrumbs>
    </div>
  );
};

export default Breadcrumbs;
