#!/bin/bash

# 提示用户输入目标目录路径
read -p "Enter the target directory (default is current directory): " target_dir
target_dir=${target_dir:-"./"} # 如果未输入，默认为当前目录

# 提示用户输入范围
read -p "Enter the start number: " start
read -p "Enter the end number: " end

# 检查输入是否为有效的数字
if ! [[ $start =~ ^[0-9]+$ ]] || ! [[ $end =~ ^[0-9]+$ ]]; then
  echo "Error: Start and end must be valid numbers."
  exit 1
fi

# 确保范围是有效的
if [ $start -gt $end ]; then
  echo "Error: Start number must be less than or equal to end number."
  exit 1
fi

# 遍历范围创建目录
for i in $(seq $start $end); do
  new_dir="${target_dir}${i}"
  if [ -d "$new_dir" ]; then
    echo "Directory already exists: $new_dir, skipping..."
  else
    mkdir -p "$new_dir"
    echo "Created directory: $new_dir"
  fi
done

echo "Operation completed."