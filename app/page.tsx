"use client";

import React, { useState } from "react";
import { useForm, useFieldArray } from "react-hook-form"; 
import { z } from "zod";
import { zodResolver } from "@hookform/resolvers/zod";

const FeatureSchema = z.object({
  feature_name: z.string().min(1, "Feature name is required"),
  feature_id: z.string().min(1, "Feature ID is required"),
  duration: z.string().min(1, "Duration is required"),
  active: z.boolean(),
});

const FormSchema = z.object({
  name: z.string().min(1, "Name required"),
  email: z.string().email("Invalid email"),
  gender: z.string().min(1, "Gender required"),
  address: z.string().min(1, "Address required"),
  phone: z.string().min(1, "Phone required"),
  features: z.array(FeatureSchema),
});

type FormValues = z.infer<typeof FormSchema>;


export default function Page() {
  const [submittedData, setSubmittedData] = useState<FormValues | null>(null);

  const {
    register,
    control,
    handleSubmit,
    reset,
    formState: { errors },
  } = useForm<FormValues>({
    resolver: zodResolver(FormSchema),
    defaultValues: {
      features: [
        { feature_name: "", feature_id: "", duration: "", active: false },
      ],
    },
  });

  const { fields, append, remove } = useFieldArray({
    control,
    name: "features",
  });

  const onSubmit = (data: FormValues) => {
    setSubmittedData(data);
    reset(); 
  };

  return (
    <div
      style={{
        padding: "30px",
        maxWidth: "700px",
        margin: "0 auto",
        fontFamily: "Arial",
      }}
    >
      <h1 style={{ textAlign: "center", marginBottom: "20px" }}>
        Registration Form
      </h1>

  
      <form
        onSubmit={handleSubmit(onSubmit)}
        style={{
          border: "1px solid #ccc",
          borderRadius: "10px",
          padding: "20px",
          background: "#fafafa",
        }}
      >
        
        <div style={{ marginBottom: "15px" }}>
          <label>Name</label>
          <input
            {...register("name")}
            style={{ width: "95%", padding: "10px" }}
          />
          {errors.name && (
            <p style={{ color: "red" }}>{errors.name.message}</p>
          )}
        </div>

      
        <div style={{ marginBottom: "15px" }}>
          <label>Email</label>
          <input
            {...register("email")}
            style={{ width: "95%", padding: "10px" }}
          />
          {errors.email && (
            <p style={{ color: "red" }}>{errors.email.message}</p>
          )}
        </div>

       
        <div style={{ marginBottom: "15px" }}>
          <label>Gender</label>
          <select
            {...register("gender")}
            style={{ width: "98%", padding: "10px" }}
          >
            <option value="">Select Gender</option>
            <option value="Male">Male</option>
            <option value="Female">Female</option>
          </select>
          {errors.gender && (
            <p style={{ color: "red" }}>{errors.gender.message}</p>
          )}
        </div>

        
        <div style={{ marginBottom: "15px" }}>
          <label>Address</label>
          <input
            {...register("address")}
            style={{ width: "95%", padding: "10px" }}
          />
          {errors.address && (
            <p style={{ color: "red" }}>{errors.address.message}</p>
          )}
        </div>

       
        <div style={{ marginBottom: "15px" }}>
          <label>Phone Number</label>
          <input
            {...register("phone")}
            style={{ width: "95%", padding: "10px" }}
          />
          {errors.phone && (
            <p style={{ color: "red" }}>{errors.phone.message}</p>
          )}
        </div>


        <h3 style={{ marginTop: "20px" }}>Features</h3>

        {fields.map((item, index) => (
          <div
            key={item.id}
            style={{
              padding: "15px",
              border: "1px solid #ddd",
              borderRadius: "8px",
              marginBottom: "10px",
            }}
          >
            <div style={{ marginBottom: "10px" }}>
              <label>Feature Name</label>
              <input
                {...register(`features.${index}.feature_name`)}
                style={{ width: "95%", padding: "10px" }}
              />
            </div>

            <div style={{ marginBottom: "10px" }}>
              <label>Feature ID</label>
              <input
                {...register(`features.${index}.feature_id`)}
                style={{ width: "95%", padding: "10px" }}
              />
            </div>

            <div style={{ marginBottom: "10px" }}>
              <label>Duration</label>
              <input
                {...register(`features.${index}.duration`)}
                style={{ width: "95%", padding: "10px" }}
              />
            </div>

            <div style={{ marginBottom: "10px" }}>
              <label>
                <input
                  type="checkbox"
                  {...register(`features.${index}.active`)}
                />{" "}
                Active
              </label>
            </div>

      
            {fields.length > 1 && (
              <button
                type="button"
                onClick={() => remove(index)}
                style={{
                  background: "red",
                  color: "white",
                  padding: "5px 10px",
                  border: "none",
                  borderRadius: "5px",
                }}
              >
                Remove
              </button>
            )}
          </div>
        ))}

     
        <button
          type="button"
          onClick={() =>
            append({
              feature_name: "",
              feature_id: "",
              duration: "",
              active: false,
            })
          }
          style={{
            background: "#007bff",
            color: "white",
            padding: "8px 12px",
            border: "none",
            borderRadius: "5px",
            marginBottom: "20px",
          }}
        >
          + Add Feature
        </button>

  
        <button
          type="submit"
          style={{
            background: "green",
            color: "white",
            padding: "10px",
            border: "none",
            width: "100%",
            borderRadius: "5px",
            fontSize: "16px",
          }}
        >
          Submit
        </button>
      </form>

    
      {submittedData && (
        <div style={{ marginTop: "40px" }}>
          <h2>Submitted Data</h2>

        
          <table
            border={1}
            cellPadding={10}
            style={{ width: "100%", borderCollapse: "collapse" }}
          >
            <tbody>
              <tr><td>Name</td><td>{submittedData.name}</td></tr>
              <tr><td>Email</td><td>{submittedData.email}</td></tr>
              <tr><td>Gender</td><td>{submittedData.gender}</td></tr>
              <tr><td>Address</td><td>{submittedData.address}</td></tr>
              <tr><td>Phone</td><td>{submittedData.phone}</td></tr>
            </tbody>
          </table>

          {/* Features table */}
          <h3 style={{ marginTop: "20px" }}>Features</h3>
          <table
            border={1}
            cellPadding={10}
            style={{ width: "100%", borderCollapse: "collapse" }}
          >
            <thead>
              <tr>
                <th>Name</th>
                <th>Feature ID</th>
                <th>Duration</th>
                <th>Active</th>
              </tr>
            </thead>
            <tbody>
              {submittedData.features.map((f, i) => (
                <tr key={i}>
                  <td>{f.feature_name}</td>
                  <td>{f.feature_id}</td>
                  <td>{f.duration}</td>
                  <td>{f.active ? "Yes" : "No"}</td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      )}
    </div>
  );
}
