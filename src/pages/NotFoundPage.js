import React from "react";
import { Link } from "react-router-dom";
import PageHeader from "../components/common/PageHeader";
import Button from "../components/common/Button";

export default function NotFoundPage() {
  return (
    <div className="page-header">
      <PageHeader
        title="404: Lost in Space"
        subtitle="This page drifted outside our observable universe."
      />
      <Link to="/">
        <Button>Back to Home</Button>
      </Link>
    </div>
  );
}
