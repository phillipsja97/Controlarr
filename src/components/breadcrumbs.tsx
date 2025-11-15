import {
  Breadcrumb,
  BreadcrumbItem,
  BreadcrumbLink,
  BreadcrumbList,
  BreadcrumbSeparator,
} from "@/components/ui/breadcrumbs/breadcrumb";
import { SlashIcon, HomeIcon } from "lucide-react"
import { useEffect, useState } from 'react';
import { useLocation } from "react-router-dom";

interface Location {
    hash: string;
    key: string;
    pathname: string;
    search: string;
    state: string;
}

interface Breadcrumbs {
    crumbTypeIsArray: boolean;
    crumbs: string[];
}

const Breadcrumbs = () => {
    const [crumbs, setCrumbs] = useState<string[]>([])
    const location = useLocation();

    const getBreadcrumbs = (location: Location) => {
        const parts = [];
        if (location.pathname === undefined) {
            parts.push("Home");
            return parts;
        } else if (location.pathname.includes("/") && location.pathname !== "/") {
            const pathParts = location.pathname.split("/");
            console.log(pathParts, "PATH PARTS")
            return pathParts;
        } else {
            parts.push("Home");
            return parts;
        }
    }

    useEffect(() => {
        console.log(location);
        const crumbs = getBreadcrumbs(location);
        setCrumbs(crumbs);
    },[location]);

    return (
        <Breadcrumb>
            <BreadcrumbList>
            {
                crumbs
                ? crumbs.map((x, i) => (
                    <>
                    <BreadcrumbItem>
                      <BreadcrumbLink>
                        {
                            i === 0
                            ?   <HomeIcon />
                            : 
                                <a href={x}>
                                    {x}
                                </a>
                        }
                      </BreadcrumbLink>
                    </BreadcrumbItem>
                    {
                        crumbs.length === i + 1
                        ?   <div></div>
                        : 
                        <BreadcrumbSeparator>
                            <SlashIcon />
                        </BreadcrumbSeparator>
                    }
                    </>
                ))
                : 
                <BreadcrumbItem>
                    Home
                </BreadcrumbItem>
            }
            </BreadcrumbList>
        </Breadcrumb>
    )
}

export default Breadcrumbs;