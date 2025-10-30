import React, { useState } from 'react'
import { Modal } from 'antd'
import moment from 'moment';
import { CSVLink } from 'react-csv';
import { Button, Form, Input, Select, DatePicker } from 'antd';


const App = () => {
  const [data, setData] = useState([])
  const [isModalOpen, setIsModalOpen] = useState(false);
  const [form] = Form.useForm()



  const createRecod = (values) => {
    values.date = moment(values.date).format("YYYY-MM-DD"); 
    setData(prev => [...prev, values]);
    
    setIsModalOpen(false); 
    form.resetFields();    
  };

  const headers = [
    { label: "Customer's Name", key: "name" },
    { label: "Mobile", key: "mobile" },
    { label: "Email", key: "email" },
    { label: "Product", key: "product" },
    { label: "Amount", key: "amount" },
    { label: "Status", key: "status" },
    { label: "Date", key: "date" },
  ];


  return (
    <>
      <div className="bg-gray-300 min-h-screen space-y-6 py-12">
        <h1 className="text-3xl font-bold text-center">CSV Example</h1>
        <div className="bg-white w-9/12 flex justify-between items-center mx-auto rounded-lg p-4">
          <button
            className="bg-indigo-500 text-white font-medium px-12 py-3 rounded"
            onClick={() => setIsModalOpen(true)}
          >
            New Record
          </button>
          <CSVLink data={data} headers={headers} className="bg-red-500 text-white font-medium px-12 py-3 rounded">
            Export to CSV
          </CSVLink>



        </div>

        <div className="bg-white w-9/12 mx-auto rounded-lg p-4 overflow-x-auto">
          <table className="w-full table-auto border-collapse">
            <thead className="bg-pink-500 text-white/90">
              <tr>
                <th className="border px-4 py-2 text-left">Customer's name</th>
                <th className="border px-4 py-2 text-left">Mobile</th>
                <th className="border px-4 py-2 text-left">Email</th>
                <th className="border px-4 py-2 text-left">Product</th>
                <th className="border px-4 py-2 text-left">Amount</th>
                <th className="border px-4 py-2 text-left">Status</th>
                <th className="border px-4 py-2 text-left">Date</th>
              </tr>
            </thead>
            <tbody>
              {
                data.map((item, index) => (
                  <tr className="hover:bg-gray-100" key={index}>
                    <td className="border px-4 py-2">{item.name}</td>
                    <td className="border px-4 py-2">{item.mobile}</td>
                    <td className="border px-4 py-2">{item.email}</td>
                    <td className="border px-4 py-2">{item.product}</td>
                    <td className="border px-4 py-2">{item.amount}</td>
                    <td className="border px-4 py-2">{item.status}</td>
                    <td className="border px-4 py-2">{item.date}</td>
                  </tr>
                ))
              }
              {/* Add more rows as needed */}
            </tbody>
          </table>
        </div>
        <Modal
          open={isModalOpen}
          onCancel={() => setIsModalOpen(false)}
          // onCancel={handelClou}
          footer={null}
          title="Add New Record"
        >

          <Form onFinish={createRecod}
            form={form}
            layout="vertical"
            name="recordForm"
          >
            <Form.Item
              name="name"
              label="Customer's Name"
              rules={[{ required: true, message: 'Please enter name' }]}
            >
              <Input />
            </Form.Item>

            <Form.Item
              name="mobile"
              label="Mobile"
              rules={[{ required: true, message: 'Please enter mobile number' }]}
            >
              <Input />
            </Form.Item>

            <Form.Item
              name="email"
              label="Email"
              rules={[
                { type: 'email', message: 'Enter a valid email' },
                { required: true, message: 'Please enter email' },
              ]}
            >
              <Input />
            </Form.Item>

            <Form.Item
              name="product"
              label="Product"
              rules={[{ required: true, message: 'Please enter product name' }]}
            >
              <Input />
            </Form.Item>

            <Form.Item
              name="amount"
              label="Amount"
              rules={[{ required: true, message: 'Please enter amount' }]}
            >
              <Input type="number" />
            </Form.Item>

            <Form.Item
              name="status"
              label="Status"
              rules={[{ required: true, message: 'Please select status' }]}
            >
              <Select placeholder="Select status">
                <Select.Option value="Cold">Cold</Select.Option>
                <Select.Option value="Hot">Hot</Select.Option>
                <Select.Option value="Closed">Closed</Select.Option>
              </Select>
            </Form.Item>

            <Form.Item
              name="date"
              label="Date"
              rules={[{ required: true, message: 'Please pick a date' }]}
            >
              <DatePicker className='w-full' />
            </Form.Item>
            <Form.Item
            >
              <Button type="primary" htmlType="submit" > New Record </Button>


            </Form.Item>

          </Form>

        </Modal>
      </div>

    </>
  )
}

export default App
