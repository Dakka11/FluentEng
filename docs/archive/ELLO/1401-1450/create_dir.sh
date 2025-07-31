#!/bin/bash

# 指定目标目录
target_dir="./"

# 指定数字范围
start=1401
end=1450

# 遍历数字范围并创建目录
for i in $(seq $start $end); do
    new_dir="${target_dir}${i}"
    mkdir -p "$new_dir"
    echo "Created directory: $new_dir"
done
