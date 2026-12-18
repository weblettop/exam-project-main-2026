import React from 'react';
import { Field } from 'formik';

const FieldFileInput = ({ classes, ...rest }) => {
  const { fileUploadContainer, labelClass, fileNameClass, fileInput } = classes;

  return (
    <Field name={rest.name}>
      {(props) => {
        const { form } = props;

        const getFileName = () => {
          if (props.field.value) {
            return props.field.value.name;
          }
          return '';
        };

        return (
          <div className={fileUploadContainer}>
            <label htmlFor="fileInput" className={labelClass}>
              Choose file
            </label>
            <span id="fileNameContainer" className={fileNameClass}>
              {getFileName()}
            </span>
            <input
              name={props.field.name}
              className={fileInput}
              id="fileInput"
              type="file"
              onChange={(e) =>
                form.setFieldValue(props.field.name, e.currentTarget.files[0])
              }
            />
          </div>
        );
      }}
    </Field>
  );
};

export default FieldFileInput;
